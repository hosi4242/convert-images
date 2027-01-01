import { useEffect, useMemo, useState } from "react";
import { CalendarPlus, Check, Clock3, Copy, ExternalLink, Plus, RotateCcw, Trash2 } from "lucide-react";
import { useI18n } from "@/i18n/I18nContext";

type City = {
  id: string;
  name: string;
  country: string;
  region: string;
  tz: string;
  rank: number;
  aliases?: string[];
  synthetic?: boolean;
};
type Schedule = { start: number; end: number; lunch: number };
type PlannerState = {
  v: number;
  cities: City[];
  schedules: Schedule[];
  date: string;
  hourFormat: 12 | 24;
  meetingLength: 30 | 60 | 90;
};
type CityRange = {
  start: { y: number; m: number; d: number; hh: number; mm: number };
  end: { y: number; m: number; d: number; hh: number; mm: number };
  dayOffset: number;
  endDateDiffers: boolean;
  outsideMin?: number;
  nightMin?: number;
};
type PlannerResult = {
  recommendation: {
    kind: "overlap" | "fallback";
    startUtc: number;
    endUtc: number;
    perCity: CityRange[];
    outsideCityIndexes: number[];
    totalOutsideMin: number;
    totalNightMin: number;
  } | null;
  overlapRanges: Array<{ startUtc: number; endUtc: number; lengthMin: number; perCity: CityRange[] }>;
  slots: Array<{ startUtc: number; inSession: boolean; working: boolean[]; overlap: boolean }>;
  warnings: Array<{ code: string; cityIndex?: number }>;
  sameTimezonePairs: Array<{ a: number; b: number; reason: string }>;
  dstChangeInWindow: boolean[];
  nowSlotIndex: number;
};
type Engine = {
  parseUrlState: (search: string, opts: { cities: City[]; nowMs: number; detectedTz: string }) => PlannerState;
  computeOverlap: (state: PlannerState, opts: { nowMs: number }) => PlannerResult;
  formatTimeParts: (parts: CityRange["start"], opts: { hourFormat: number }) => string;
  buildUrlState: (state: PlannerState) => string;
  buildIcs: (opts: { nowMs: number; uid: string; startUtc: number; endUtc: number; title: string; description: string }) => string;
  buildGoogleCalUrl: (opts: { startUtc: number; endUtc: number; title: string; description: string }) => string;
  validateDate: (date: string, opts: { nowMs: number }) => { ok: boolean; date: string; clamped: boolean };
};
declare global {
  interface Window {
    TZO?: Engine;
    TZO_CITIES?: City[];
  }
}

const ENGINE_URL = "https://time-zone-overlap.hosi4242.workers.dev/assets/engine.js";
const CITIES_URL = "https://time-zone-overlap.hosi4242.workers.dev/assets/cities.js";
const STANDALONE_URL = "https://time-zone-overlap.hosi4242.workers.dev/";
const DEFAULT_SCHEDULE: Schedule = { start: 540, end: 1080, lunch: 0 };

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector("script[data-tzo-src='" + src + "']") as HTMLScriptElement | null;
    if (existing?.dataset.loaded === "true") { resolve(); return; }
    const script = existing ?? document.createElement("script");
    const done = () => { script.dataset.loaded = "true"; resolve(); };
    const fail = () => reject(new Error("Unable to load time-zone calculation resources."));
    script.addEventListener("load", done, { once: true });
    script.addEventListener("error", fail, { once: true });
    if (!existing) {
      script.src = src;
      script.async = false;
      script.dataset.tzoSrc = src;
      document.head.appendChild(script);
    }
  });
}

function minuteLabel(value: number) {
  return String(Math.floor(value / 60)).padStart(2, "0") + ":" + String(value % 60).padStart(2, "0");
}
function cityGroup(region: string, ko: boolean) {
  const names: Record<string, [string, string]> = {
    na: ["North America", "북아메리카"], sa: ["South America", "남아메리카"],
    eu: ["Europe", "유럽"], me: ["Middle East", "중동"], af: ["Africa", "아프리카"],
    as: ["Asia", "아시아"], oc: ["Oceania", "오세아니아"]
  };
  return names[region]?.[ko ? 1 : 0] ?? (ko ? "기타" : "Other");
}
function formatDate(date: string, ko: boolean) {
  return new Intl.DateTimeFormat(ko ? "ko-KR" : "en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric", timeZone: "UTC"
  }).format(new Date(date + "T00:00:00Z"));
}

export default function TimeZoneOverlapPlanner() {
  const { language } = useI18n();
  const ko = language === "ko";
  const [engine, setEngine] = useState<Engine | null>(null);
  const [cities, setCities] = useState<City[]>([]);
  const [planner, setPlanner] = useState<PlannerState | null>(null);
  const [loadError, setLoadError] = useState("");
  const [status, setStatus] = useState("");
  const [showTable, setShowTable] = useState(false);

  useEffect(() => {
    let active = true;
    const initialise = async () => {
      try {
        await loadScript(ENGINE_URL);
        await loadScript(CITIES_URL);
        if (!window.TZO || !window.TZO_CITIES?.length) throw new Error("The time-zone data is unavailable.");
        const nowMs = Date.now();
        const detectedTz = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
        const initial = window.TZO.parseUrlState("", { cities: window.TZO_CITIES, nowMs, detectedTz });
        if (active) {
          setEngine(window.TZO);
          setCities(window.TZO_CITIES);
          setPlanner(initial);
        }
      } catch {
        if (active) setLoadError(ko ? "시간대 계산 자료를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요." : "The time-zone resources could not be loaded. Please try again.");
      }
    };
    void initialise();
    return () => { active = false; };
  }, [ko]);

  const result = useMemo(() => {
    if (!engine || !planner) return null;
    try { return engine.computeOverlap(planner, { nowMs: Date.now() }); }
    catch { return null; }
  }, [engine, planner]);

  const updatePlanner = (updater: (current: PlannerState) => PlannerState) => {
    setPlanner(current => current ? updater(current) : current);
    setStatus("");
  };
  const updateSchedule = (index: number, patch: Partial<Schedule>) => updatePlanner(current => {
    const schedules = current.schedules.map((item, i) => i === index ? { ...item, ...patch } : item);
    if (schedules[index].start === schedules[index].end) {
      setStatus(ko ? "시작 시간과 종료 시간은 같을 수 없습니다." : "Start and end times must be different.");
      return current;
    }
    return { ...current, schedules };
  });
  const selectCity = (index: number, cityId: string) => {
    const city = cities.find(item => item.id === cityId);
    if (!city) return;
    updatePlanner(current => ({
      ...current,
      cities: current.cities.map((item, i) => i === index ? city : item)
    }));
  };
  const addCity = () => {
    if (!planner || planner.cities.length >= 3) return;
    const next = cities.find(city => !planner.cities.some(selected => selected.id === city.id));
    if (!next) return;
    updatePlanner(current => ({
      ...current,
      cities: [...current.cities, next],
      schedules: [...current.schedules, { ...DEFAULT_SCHEDULE }]
    }));
  };
  const removeCity = (index: number) => updatePlanner(current => ({
    ...current,
    cities: current.cities.filter((_, i) => i !== index),
    schedules: current.schedules.filter((_, i) => i !== index)
  }));
  const formatTime = (parts: CityRange["start"]) => engine?.formatTimeParts(parts, { hourFormat: planner?.hourFormat ?? 24 }) ?? minuteLabel(parts.hh * 60 + parts.mm);
  const copyText = async (value: string, success: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus(success);
    } catch {
      setStatus(ko ? "복사하지 못했습니다. 내용을 직접 선택해 주세요." : "Copy failed. Please select and copy the text manually.");
    }
  };
  const copyRecommendation = () => {
    if (!planner || !result?.recommendation) return;
    const recommendation = result.recommendation;
    const lines = [
      (ko ? "추천 회의 시간" : "Recommended meeting time") + " (" + (recommendation.kind === "overlap" ? (ko ? "겹침" : "overlap") : (ko ? "대체" : "fallback")) + ")",
      ...recommendation.perCity.map((range, index) => planner.cities[index].name + ": " + formatTime(range.start) + "–" + formatTime(range.end) + (range.dayOffset ? " (" + (range.dayOffset > 0 ? "+" : "") + range.dayOffset + (ko ? "일" : " day") + ")" : ""))
    ];
    void copyText(lines.join("\n"), ko ? "추천 결과를 복사했습니다." : "Recommendation copied.");
  };
  const copyShareLink = () => {
    if (!engine || !planner) return;
    void copyText(window.location.origin + "/time-zone-overlap" + engine.buildUrlState(planner), ko ? "공유 링크를 복사했습니다." : "Share link copied.");
  };
  const downloadCalendar = () => {
    if (!engine || !result?.recommendation) return;
    const rec = result.recommendation;
    const title = ko ? "시간대 겹침 회의" : "Time zone overlap meeting";
    const description = rec.perCity.map((range, index) => planner!.cities[index].name + ": " + formatTime(range.start) + "–" + formatTime(range.end)).join("\n");
    const ics = engine.buildIcs({ nowMs: Date.now(), uid: "toolmingle-" + Date.now() + "@toolmingle.dev", startUtc: rec.startUtc, endUtc: rec.endUtc, title, description });
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "time-zone-meeting.ics";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  if (loadError) return <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">{loadError}</div>;
  if (!planner || !engine) return <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500">{ko ? "시간대 계산 도구를 준비하고 있습니다..." : "Loading the time-zone planner..."}</div>;

  const recommendation = result?.recommendation;
  const dateLimits = (() => {
    const now = new Date();
    const lower = new Date(Date.UTC(now.getUTCFullYear() - 2, now.getUTCMonth(), now.getUTCDate()));
    const upper = new Date(Date.UTC(now.getUTCFullYear() + 2, now.getUTCMonth(), now.getUTCDate()));
    return { min: lower.toISOString().slice(0, 10), max: upper.toISOString().slice(0, 10) };
  })();
  const groupedCities = cities.reduce<Record<string, City[]>>((groups, city) => {
    (groups[city.region] ??= []).push(city);
    return groups;
  }, {});
  const cityOptions = Object.entries(groupedCities).sort(([a], [b]) => a.localeCompare(b));

  return (
    <section className="space-y-4" aria-label={ko ? "시간대 겹침 도구" : "Time zone overlap tool"}>
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600">{ko ? "시간대 · 근무시간 · 서머타임 지원" : "TIME ZONES · WORKING HOURS · DST AWARE"}</p>
            <h2 className="mt-1 text-lg font-extrabold text-slate-800">{ko ? "겹침 시간 설정" : "Overlap settings"}</h2>
            <p className="mt-1 text-sm leading-6 text-slate-500">{ko ? "도시, 근무시간, 날짜와 최소 겹침 시간을 선택하세요." : "Choose cities, working hours, date, and the minimum overlap length."}</p>
          </div>
          <button type="button" onClick={() => {
            const initial = engine.parseUrlState("", { cities, nowMs: Date.now(), detectedTz: Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC" });
            setPlanner(initial);
            setStatus("");
          }} className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-bold text-slate-600 hover:bg-slate-50"><RotateCcw className="h-3.5 w-3.5" />{ko ? "초기화" : "Reset"}</button>
        </div>

        <div className="mt-4 space-y-3">
          {planner.cities.map((city, index) => (
            <div key={city.id + "-" + index} className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-xs font-extrabold text-blue-700">{index + 1}</span>
                  <div className="min-w-0"><p className="truncate text-sm font-bold text-slate-800">{city.name}</p><p className="truncate text-xs text-slate-500">{city.country} · {city.tz}</p></div>
                </div>
                {planner.cities.length > 2 && <button type="button" onClick={() => removeCity(index)} className="inline-flex min-h-9 items-center gap-1 rounded-lg px-2 text-xs font-semibold text-slate-500 hover:bg-white hover:text-red-600"><Trash2 className="h-3.5 w-3.5" />{ko ? "삭제" : "Remove"}</button>}
              </div>
              <label className="mt-3 block text-xs font-semibold text-slate-600">{ko ? "도시 선택" : "Choose city"}
                <select value={city.id} onChange={event => selectCity(index, event.target.value)} className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
                  {cityOptions.map(([region, items]) => <optgroup key={region} label={cityGroup(region, ko)}>
                    {items.map(item => <option key={item.id} value={item.id} disabled={planner.cities.some((selected, i) => i !== index && selected.id === item.id)}>{item.name} — {item.country}</option>)}
                  </optgroup>)}
                </select>
              </label>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <label className="text-xs font-semibold text-slate-600">{ko ? "근무 시작" : "Work starts"}
                  <input type="time" step="900" value={minuteLabel(planner.schedules[index].start)} onChange={event => updateSchedule(index, { start: event.target.value.split(":").reduce((acc, part, i) => acc + Number(part) * (i === 0 ? 60 : 1), 0) })} className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800" />
                </label>
                <label className="text-xs font-semibold text-slate-600">{ko ? "근무 종료" : "Work ends"}
                  <input type="time" step="900" value={minuteLabel(planner.schedules[index].end)} onChange={event => updateSchedule(index, { end: event.target.value.split(":").reduce((acc, part, i) => acc + Number(part) * (i === 0 ? 60 : 1), 0) })} className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800" />
                </label>
              </div>
              <label className="mt-3 flex min-h-9 items-center gap-2 text-xs font-medium text-slate-600">
                <input type="checkbox" checked={planner.schedules[index].lunch === 1} onChange={event => updateSchedule(index, { lunch: event.target.checked ? 1 : 0 })} className="h-4 w-4 rounded border-slate-300 text-blue-600" />
                {ko ? "점심시간 12:00–13:00 제외" : "Exclude lunch break (12:00–13:00)"}
              </label>
            </div>
          ))}
        </div>
        <button type="button" onClick={addCity} disabled={planner.cities.length >= 3} className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 text-xs font-bold text-blue-700 hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-50"><Plus className="h-4 w-4" />{ko ? "도시 추가" : "Add city"} <span className="font-medium text-blue-500">({planner.cities.length}/3)</span></button>

        <div className="mt-4 grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-3">
          <label className="text-xs font-semibold text-slate-600">{ko ? "기준 날짜 (첫 번째 도시)" : "Date (first city is the anchor)"}
            <input type="date" min={dateLimits.min} max={dateLimits.max} value={planner.date} onChange={event => {
              const checked = engine.validateDate(event.target.value, { nowMs: Date.now() });
              if (checked.ok) updatePlanner(current => ({ ...current, date: checked.date }));
            }} className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800" />
          </label>
          <fieldset>
            <legend className="text-xs font-semibold text-slate-600">{ko ? "시간 표시 형식" : "Time format"}</legend>
            <div className="mt-1.5 flex h-11 rounded-xl border border-slate-200 bg-slate-50 p-1">
              {[24, 12].map(format => <button key={format} type="button" onClick={() => updatePlanner(current => ({ ...current, hourFormat: format as 12 | 24 }))} className={"flex-1 rounded-lg text-xs font-bold " + (planner.hourFormat === format ? "bg-white text-blue-700 shadow-sm" : "text-slate-500")}>{format === 24 ? (ko ? "24시간" : "24-hour") : (ko ? "12시간" : "12-hour")}</button>)}
            </div>
          </fieldset>
          <fieldset>
            <legend className="text-xs font-semibold text-slate-600">{ko ? "최소 회의 시간" : "Minimum meeting length"}</legend>
            <div className="mt-1.5 flex h-11 rounded-xl border border-slate-200 bg-slate-50 p-1">
              {([30, 60, 90] as const).map(length => <button key={length} type="button" onClick={() => updatePlanner(current => ({ ...current, meetingLength: length }))} className={"flex-1 rounded-lg text-xs font-bold " + (planner.meetingLength === length ? "bg-white text-blue-700 shadow-sm" : "text-slate-500")}>{length}{ko ? "분" : "m"}</button>)}
            </div>
          </fieldset>
        </div>
        <p className="mt-2 text-xs text-slate-400">{formatDate(planner.date, ko)} · {ko ? "첫 번째 도시의 날짜를 기준으로 계산합니다." : "The first city defines the calendar date for the comparison."}</p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex items-center gap-2"><Clock3 className="h-5 w-5 text-blue-600" /><h3 className="font-extrabold text-slate-800">{ko ? "추천 회의 시간" : "Recommended meeting time"}</h3></div>
        {!recommendation ? <p className="mt-3 text-sm text-slate-500">{ko ? "선택한 조건에서 가능한 회의 시간을 찾지 못했습니다." : "No valid meeting window was found for this selection."}</p> : <>
          <div className="mt-3 rounded-xl bg-blue-50 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-700">{recommendation.kind === "overlap" ? (ko ? "모든 도시의 근무시간이 겹칩니다" : "FULL WORKING-HOUR OVERLAP") : (ko ? "대체 가능한 시간" : "BEST AVAILABLE FALLBACK")}</p>
            <div className="mt-2 space-y-2">
              {recommendation.perCity.map((range, index) => <div key={planner.cities[index].id} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-blue-100 pb-2 last:border-0 last:pb-0">
                <span className="text-sm font-semibold text-slate-700">{planner.cities[index].name}</span>
                <span className="text-lg font-extrabold tabular-nums text-blue-800">{formatTime(range.start)} – {formatTime(range.end)}{range.dayOffset !== 0 ? <small className="ml-1 text-xs font-semibold">({range.dayOffset > 0 ? "+" : ""}{range.dayOffset}{ko ? "일" : "d"})</small> : null}</span>
              </div>)}
            </div>
            {recommendation.kind === "fallback" && <p className="mt-3 text-xs leading-5 text-amber-800">{ko ? "모든 도시의 근무시간이 동시에 겹치지 않아 근무시간 외 부담을 줄이는 대체 시간을 추천합니다." : "There is no full overlap, so this suggestion minimizes time outside working hours according to the planner's scoring rules."}</p>}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={copyRecommendation} className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-blue-600 px-3 text-xs font-bold text-white hover:bg-blue-700"><Copy className="h-3.5 w-3.5" />{ko ? "결과 복사" : "Copy result"}</button>
            <button type="button" onClick={copyShareLink} className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-bold text-slate-600 hover:bg-slate-50"><Copy className="h-3.5 w-3.5" />{ko ? "공유 링크 복사" : "Copy share link"}</button>
            <button type="button" onClick={downloadCalendar} className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-bold text-slate-600 hover:bg-slate-50"><CalendarPlus className="h-3.5 w-3.5" />{ko ? "캘린더 파일" : "Calendar file"}</button>
            <a href={engine.buildGoogleCalUrl({ startUtc: recommendation.startUtc, endUtc: recommendation.endUtc, title: ko ? "시간대 겹침 회의" : "Time zone overlap meeting", description: recommendation.perCity.map((range, index) => planner.cities[index].name + ": " + formatTime(range.start) + "–" + formatTime(range.end)).join("\n") })} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-bold text-slate-600 hover:bg-slate-50"><ExternalLink className="h-3.5 w-3.5" />Google Calendar</a>
          </div>
        </>}
        {status && <p role="status" className="mt-3 text-xs font-semibold text-emerald-700"><Check className="mr-1 inline h-3.5 w-3.5" />{status}</p>}
      </div>

      {result && <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div><h3 className="font-extrabold text-slate-800">{ko ? "겹침시간 타임라인" : "Overlap timeline"}</h3><p className="mt-1 text-xs leading-5 text-slate-500">{ko ? "첫 번째 도시의 현지 날짜를 기준으로 모든 도시의 시간을 비교합니다." : "All cities are compared on one shared timeline anchored to the first city's local date."}</p></div>
          <div className="flex flex-wrap gap-3 text-[11px] font-medium text-slate-500"><span><i className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-emerald-500" />{ko ? "겹침" : "Overlap"}</span><span><i className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-blue-300" />{ko ? "근무시간" : "Working"}</span><span><i className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-slate-200" />{ko ? "근무시간 외" : "Outside hours"}</span></div>
        </div>
        <div className="mt-4 space-y-3">
          {planner.cities.map((city, cityIndex) => <div key={city.id}>
            <div className="mb-1 flex items-center justify-between gap-2"><span className="text-xs font-bold text-slate-700">{city.name}</span><span className="text-[10px] text-slate-400">{city.tz}</span></div>
            <div className="grid gap-px overflow-hidden rounded-lg bg-slate-100" style={{ gridTemplateColumns: "repeat(" + result.slots.length + ", minmax(0, 1fr))" }}>
              {result.slots.map((slot, slotIndex) => <div key={slot.startUtc} title={formatTime(engine && engine.formatTimeParts((() => {
                const parts = new Intl.DateTimeFormat("en-US", { timeZone: city.tz, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date(slot.startUtc));
                return { y: 0, m: 0, d: 0, hh: Number(parts.find(part => part.type === "hour")?.value ?? 0), mm: Number(parts.find(part => part.type === "minute")?.value ?? 0) };
              })(), { hourFormat: planner.hourFormat }))} className={"h-5 min-w-0 " + (slot.overlap ? "bg-emerald-500" : slot.working[cityIndex] ? "bg-blue-300" : "bg-slate-200") + (slotIndex % 4 === 0 ? " border-l border-white/70" : "")} />)}
            </div>
          </div>)}
        </div>
        <div className="mt-2 flex justify-between text-[10px] tabular-nums text-slate-400"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div>
        {result.warnings.length > 0 && <p className="mt-3 rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">{ko ? "일부 시간대에는 15분 단위가 아닌 UTC 오프셋이 적용됩니다. 타임라인은 15분 단위로 표시됩니다." : "Some time zones use offsets that are not aligned to 15 minutes. The timeline is still displayed on a 15-minute grid."}</p>}
        {result.sameTimezonePairs.length > 0 && <p className="mt-2 text-xs text-slate-500">{ko ? "일부 도시는 같은 시간대 또는 해당 날짜에 같은 UTC 오프셋을 사용합니다." : "Some selected cities share a time zone or the same UTC offset on this date."}</p>}
        <button type="button" onClick={() => setShowTable(value => !value)} className="mt-4 min-h-10 rounded-lg border border-slate-200 px-3 text-xs font-bold text-slate-600 hover:bg-slate-50">{showTable ? (ko ? "표 닫기" : "Hide table") : (ko ? "겹침시간 표 보기" : "View overlap table")}</button>
        {showTable && <div className="mt-3 overflow-x-auto"><table className="w-full min-w-[440px] border-collapse text-left text-xs"><thead><tr className="border-b border-slate-200 text-slate-500"><th className="p-2">{ko ? "겹치는 시간" : "Overlap range"}</th><th className="p-2">{ko ? "현지 시간" : "Local times"}</th></tr></thead><tbody>
          {result.overlapRanges.length === 0 ? <tr><td colSpan={2} className="p-3 text-slate-500">{ko ? "모든 도시의 근무시간이 겹치는 구간이 없습니다." : "There are no full working-hour overlap ranges."}</td></tr> : result.overlapRanges.map((range, index) => <tr key={range.startUtc} className="border-b border-slate-100"><td className="p-2 font-semibold text-slate-700">{formatTime(range.perCity[0].start)}–{formatTime(range.perCity[0].end)} ({range.lengthMin}{ko ? "분" : " min"})</td><td className="p-2 text-slate-600">{range.perCity.map((cityRange, cityIndex) => <div key={planner.cities[cityIndex].id}>{planner.cities[cityIndex].name}: {formatTime(cityRange.start)}–{formatTime(cityRange.end)}</div>)}</td></tr>)}
        </tbody></table></div>}
      </div>}
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs leading-6 text-slate-500">
        {ko ? "시간대 계산은 브라우저의 국제화 기능과 IANA 시간대 데이터를 사용합니다. 서머타임 및 날짜 변경을 반영하지만, 각국 정부의 미래 시간대 규칙 변경이 브라우저 데이터에 즉시 반영되지 않을 수 있습니다. 중요한 회의는 캘린더에서도 확인하세요." : "Calculations use your browser's internationalization features and IANA time-zone data to account for daylight-saving changes and date boundaries. Governments may change future time-zone rules, and browser data may not reflect every update immediately. Confirm important meetings in your calendar."}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3">
        <span className="text-xs text-slate-500">{ko ? "독립된 화면에서 전체 기능을 사용하려면 새 창으로 열 수 있습니다." : "Open the standalone version in a new tab for the full independent experience."}</span>
        <a href={STANDALONE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-bold text-slate-600 hover:border-blue-200 hover:text-blue-700"><ExternalLink className="h-3.5 w-3.5" />{ko ? "새 창에서 열기" : "Open in new tab"}</a>
      </div>
    </section>
  );
}
