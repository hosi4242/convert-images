import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, Clock3, RotateCcw, Maximize2, Volume2, VolumeX } from "lucide-react";
import { useI18n } from "@/i18n/I18nContext";
import LanguageSelector from "@/components/LanguageSelector";
import SupportCTA, { SupportButton } from "@/components/SupportCTA";

const PRESETS = [1, 5, 10, 15, 25, 30, 60];

export default function TimerPage() {
  const { language } = useI18n();
  const ko = language === "ko";
  const copy = (...values: string[]) => ko ? values[0] : values[1];
  const standalone = typeof window === "undefined" || window.location.pathname.replace(/\/$/, "") === "/timer";
  const [seconds, setSeconds] = useState(5 * 60);
  const [remaining, setRemaining] = useState(5 * 60);
  const [running, setRunning] = useState(false);
  const [sound, setSound] = useState(true);
  const [customOpen, setCustomOpen] = useState(false);
  const [customHours, setCustomHours] = useState(0);
  const [customMinutes, setCustomMinutes] = useState(10);
  const [customSeconds, setCustomSeconds] = useState(0);
  const audioRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = ko ? "온라인 타이머 | 무료 타이머 - ToolMingle" : "Online Timer | Free Timer - ToolMingle";
    const description = ko
      ? "설치 없이 브라우저에서 바로 사용하는 무료 온라인 타이머. 1분부터 60분까지 빠르게 선택하거나 원하는 시간을 직접 설정할 수 있습니다."
      : "A free online timer that runs in your browser. Choose 1 to 60 minutes or set a custom duration, then start, pause, resume, or reset without installing anything.";
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    const canonicalUrl = "https://toolmingle.dev/timer";
    const setMeta = (selector: string, attribute: "name" | "property", key: string, value: string) => {
      let meta = document.querySelector(selector) as HTMLMetaElement | null;
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute(attribute, key);
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", value);
    };
    const title = document.title;
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", description);
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) { canonical = document.createElement("link"); canonical.rel = "canonical"; document.head.appendChild(canonical); }
    canonical.href = canonicalUrl;
    const old = document.getElementById("toolmingle-timer-jsonld");
    old?.remove();
    const faq = ko ? [
      ["온라인 타이머는 무료인가요?", "네. ToolMingle의 온라인 타이머는 별도 설치나 회원가입 없이 무료로 사용할 수 있습니다."],
      ["원하는 시간을 직접 설정할 수 있나요?", "네. 직접 설정을 눌러 시간, 분, 초를 입력하면 원하는 시간으로 설정할 수 있습니다."],
      ["타이머가 끝나면 소리가 나나요?", "네. 소리 설정이 켜져 있으면 종료 시 브라우저에서 알림음을 재생합니다."],
      ["모바일에서도 사용할 수 있나요?", "네. 휴대폰과 태블릿을 포함한 모바일 화면에 맞게 사용할 수 있습니다."]
    ] : [
      ["Is the online timer free?", "Yes. ToolMingle's online timer is free to use without installation or sign-up."],
      ["Can I set a custom duration?", "Yes. Choose Custom and enter hours, minutes, and seconds."],
      ["Will the timer play a sound when it ends?", "Yes. When sound is enabled, the browser plays an alert sound when the timer finishes."],
      ["Can I use it on mobile?", "Yes. The timer is designed to work on phones and tablets as well as desktop browsers."]
    ];
    const schema = {
      "@context": "https://schema.org",
      "@graph": [
        {"@type":"WebPage","name":document.title,"description":description,"url":canonicalUrl,"inLanguage":ko ? "ko-KR" : "en-US"},
        {"@type":"WebApplication","name":"ToolMingle Online Timer","applicationCategory":"UtilitiesApplication","operatingSystem":"Web Browser","url":canonicalUrl,"offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}},
        {"@type":"FAQPage","mainEntity":faq.map(([q,a])=>({"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}}))}
      ]
    };
    const script = document.createElement("script");
    script.id = "toolmingle-timer-jsonld";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
    return () => { document.getElementById("toolmingle-timer-jsonld")?.remove(); };
  }, [language, ko]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemaining(prev => {
        if (prev <= 1) {
          setRunning(false);
          if (sound) playBeep();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, sound]);

  const playBeep = () => {
    try {
      const Ctx = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      const ctx = audioRef.current ?? new Ctx();
      audioRef.current = ctx;
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      oscillator.frequency.value = 880;
      gain.gain.value = 0.08;
      oscillator.connect(gain);
      gain.connect(ctx.destination);
      oscillator.start();
      oscillator.stop(ctx.currentTime + 0.35);
    } catch { /* Browser APIs may be unavailable or denied. */ }
  };

  const formatTime = (value: number) => {
    const h = Math.floor(value / 3600);
    const m = Math.floor((value % 3600) / 60);
    const s = value % 60;
    return h > 0 ? `${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}` : `${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
  };

  const progress = useMemo(() => seconds > 0 ? remaining / seconds : 0, [remaining, seconds]);

  const setMinutes = (minutes: number) => {
    const value = minutes * 60;
    setRunning(false);
    setSeconds(value);
    setRemaining(value);
    setCustomOpen(false);
  };

  const applyCustomTime = () => {
    const h = Math.max(0, Math.min(23, Math.floor(customHours)));
    const m = Math.max(0, Math.min(59, Math.floor(customMinutes)));
    const s = Math.max(0, Math.min(59, Math.floor(customSeconds)));
    const value = h * 3600 + m * 60 + s;
    if (value <= 0) return;
    setRunning(false);
    setSeconds(value);
    setRemaining(value);
    setCustomHours(h);
    setCustomMinutes(m);
    setCustomSeconds(s);
    setCustomOpen(false);
  };

  const reset = () => {
    setRunning(false);
    setRemaining(seconds);
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
      else await document.exitFullscreen();
    } catch { /* Browser APIs may be unavailable or denied. */ }
  };

  return (
    <main className={standalone ? "min-h-screen bg-slate-50 px-3 py-5 sm:px-4 sm:py-10" : ""}>
      <div className={standalone ? "mx-auto max-w-4xl" : ""}>
        {standalone && (
          <div className="mb-3 flex items-center justify-between gap-2">
            <SupportButton />
            <a href="/" className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-600 shadow-sm hover:border-blue-200 hover:text-blue-700">
              <ArrowLeft className="h-4 w-4" />{copy("도구로 돌아가기","Back to tools","ツールに戻る","返回工具")}
            </a>
            <LanguageSelector light />
          </div>
        )}

        {standalone && (
          <header className="mb-4 rounded-3xl bg-gradient-to-br from-blue-600 via-sky-500 to-cyan-400 px-5 py-4 text-white shadow-lg sm:px-8 sm:py-5">
          <div className="mb-2 inline-flex rounded-xl bg-white/15 p-2"><Clock3 className="h-6 w-6" /></div>
          <h1 className="text-xl font-extrabold tracking-tight sm:text-2xl">{copy("온라인 타이머","Online Timer","オンラインタイマー","在线计时器")}</h1>
          <p className="mt-1.5 max-w-3xl text-xs leading-5 text-blue-50 sm:text-sm">
            {copy("공부, 운동, 요리, 휴식 등 필요한 시간을 자유롭게 설정하고 바로 시작하세요. 설치와 회원가입이 필요하지 않습니다.","Set any duration you need for study, exercise, cooking, breaks, and more. No installation or sign-up required.","勉強、運動、料理、休憩など、必要な時間を自由に設定してすぐに開始できます。インストールや登録は不要です。","学习、运动、烹饪、休息等均可自由设置时间并立即开始，无需安装或注册。")}
          </p>
          </header>
        )}

        <section className="rounded-3xl border-2 border-blue-100 bg-white p-3 shadow-md sm:p-6">
          <div className="rounded-2xl bg-slate-900 px-4 py-12 text-center sm:py-20">
            <div className="text-7xl font-black tabular-nums tracking-tight text-white sm:text-9xl" aria-live="polite">{formatTime(remaining)}</div>
            <div className="mx-auto mt-6 h-2.5 max-w-lg overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-sky-400 transition-[width] duration-300" style={{width:`${progress*100}%`}} />
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-5 sm:grid-cols-4">
            {PRESETS.map(minute => <button key={minute} type="button" onClick={() => setMinutes(minute)} className={`min-h-11 rounded-xl border px-3 py-2 text-sm font-bold transition ${seconds===minute*60 ? "border-blue-500 bg-blue-50 text-blue-700" : "border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:bg-blue-50"}`}>{minute}{ko ? "분" : " min"}</button>)}
            <button type="button" onClick={() => setCustomOpen(v => !v)} className={`min-h-11 rounded-xl border px-3 py-2 text-sm font-bold transition ${customOpen ? "border-blue-500 bg-blue-50 text-blue-700" : "border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:bg-blue-50"}`}>{copy("직접 설정","Custom","カスタム","自定义")}</button>
          </div>

          {customOpen && (
            <div className="mt-3 rounded-2xl border border-blue-100 bg-blue-50/60 p-3 sm:p-4">
              <div className="grid grid-cols-3 gap-2 sm:mx-auto sm:max-w-xl">
                {[
                  [ko ? "시간" : "Hours", customHours, setCustomHours, 23],
                  [ko ? "분" : "Minutes", customMinutes, setCustomMinutes, 59],
                  [ko ? "초" : "Seconds", customSeconds, setCustomSeconds, 59]
                ].map(([label, value, setter, max]) => (
                  <label key={label as string} className="text-center">
                    <span className="mb-1 block text-xs font-bold text-slate-600">{label as string}</span>
                    <input type="number" inputMode="numeric" min="0" max={max as number} value={value as number} onChange={e => (setter as (v:number)=>void)(Math.max(0, Math.min(max as number, Number(e.target.value) || 0)))} className="h-12 w-full rounded-xl border border-slate-200 bg-white px-2 text-center text-base font-extrabold text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" aria-label={label as string} />
                  </label>
                ))}
              </div>
              <div className="mt-3 flex justify-center gap-2">
                <button type="button" onClick={applyCustomTime} disabled={customHours === 0 && customMinutes === 0 && customSeconds === 0} className="min-h-11 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50">{copy("이 시간으로 설정","Set timer","この時間に設定","设置计时器")}</button>
                <button type="button" onClick={() => setCustomOpen(false)} className="min-h-11 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-600 hover:bg-white">{copy("취소","Cancel","キャンセル","取消")}</button>
              </div>
            </div>
          )}

          <div className="mt-4 flex flex-wrap justify-center gap-2 sm:mt-5">
            <button type="button" onClick={() => setRunning(v => !v)} disabled={remaining===0} className="min-h-14 min-w-[10rem] rounded-xl bg-blue-600 px-9 py-3.5 text-base font-extrabold text-white shadow-md ring-2 ring-blue-200/70 hover:bg-blue-700 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 sm:min-w-[12rem]">{running ? copy("일시정지","Pause","一時停止","暂停") : remaining===seconds ? copy("시작","Start","開始","开始") : copy("계속","Resume","再開","继续")}</button>
            <button type="button" onClick={reset} className="inline-flex min-h-14 min-w-[9rem] items-center justify-center gap-1.5 rounded-xl border-2 border-slate-300 bg-white px-7 py-3.5 text-base font-extrabold text-slate-700 shadow-sm hover:border-blue-200 hover:bg-blue-50 sm:min-w-[10rem]"><RotateCcw className="h-4 w-4" />{copy("초기화","Reset","リセット","重置")}</button>
            <button type="button" onClick={() => setSound(v => !v)} className="inline-flex min-h-12 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50">{sound ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}{sound ? copy("소리 켜짐","Sound on","サウンドオン","声音开启") : copy("소리 꺼짐","Sound off","サウンドオフ","声音关闭")}</button>
            <button type="button" onClick={toggleFullscreen} className="inline-flex min-h-12 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50"><Maximize2 className="h-4 w-4" />{copy("전체 화면","Fullscreen","全画面","全屏")}</button>
          </div>
        </section>

        {standalone && <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <h2 className="text-lg font-extrabold text-slate-800">{copy("온라인 타이머 사용법","How to use the online timer","オンラインタイマーの使い方","在线计时器使用方法")}</h2>
          <ol className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
            {(ko ? ["원하는 시간을 선택하거나 직접 설정합니다.","시작 버튼을 눌러 카운트다운을 시작합니다.","필요하면 일시정지하거나 초기화할 수 있습니다.","공부나 운동처럼 집중이 필요한 상황에서는 전체 화면으로 사용할 수 있습니다."] : ["Choose a preset time or set a custom duration.","Press Start to begin the countdown.","Pause, resume, or reset whenever needed.","Use fullscreen mode when you want a distraction-free timer."]).map((item,i)=><li key={i} className="flex gap-2"><span className="font-bold text-blue-600">{i+1}.</span>{item}</li>)}
          </ol>
        </section>}

        {standalone && <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <h2 className="text-lg font-extrabold text-slate-800">{copy("온라인 타이머를 활용하는 방법","Ways to use an online timer","オンラインタイマーの活用方法","在线计时器的使用场景")}</h2>
          <div className="mt-3 grid gap-4 text-sm leading-6 text-slate-600 sm:grid-cols-3">
            <article>
              <h3 className="font-bold text-slate-800">{copy("공부와 집중 시간","Study and focus","勉強と集中","学习与专注")}</h3>
              <p className="mt-1">{copy("25분처럼 정해진 시간 동안 한 가지 작업에 집중하고 짧게 쉬는 방식으로 활용할 수 있습니다. 개인의 집중 패턴에 맞춰 시간을 조절해 보세요.","Set a focused work period, such as 25 minutes, followed by a short break. Adjust the duration to suit your own working rhythm.","25分などの作業時間を設定し、短い休憩と組み合わせて使えます。自分の集中リズムに合わせて調整してください。","可以设置25分钟等专注时段，并搭配短暂休息。请根据自己的专注节奏调整时长。")}</p>
            </article>
            <article>
              <h3 className="font-bold text-slate-800">{copy("요리와 생활 습관","Cooking and daily routines","料理と日常習慣","烹饪与日常习惯")}</h3>
              <p className="mt-1">{copy("조리 시간, 스트레칭, 휴식, 짧은 운동처럼 시작과 종료 시점을 놓치기 쉬운 일상 작업에 사용할 수 있습니다.","Use it for cooking, stretching, breaks, or short exercise sessions when you want a clear start and finish.","調理、ストレッチ、休憩、短い運動など、開始と終了の目安が必要な日常の作業に便利です。","可用于烹饪、伸展、休息或短时运动，帮助掌握开始和结束时间。")}</p>
            </article>
            <article>
              <h3 className="font-bold text-slate-800">{copy("회의와 작업 구간","Meetings and work blocks","会議と作業時間","会议与工作时段")}</h3>
              <p className="mt-1">{copy("발표 연습이나 회의 안건별 시간을 정해 두면 정해진 일정 안에서 진행 상황을 확인하는 데 도움이 됩니다.","Set a time limit for presentation practice or each meeting topic to keep track of the available time.","発表練習や会議の議題ごとに時間を設定すると、予定時間内で進行状況を把握しやすくなります。","为演讲练习或会议议题设置时限，有助于掌握预定时间内的进度。")}</p>
            </article>
          </div>
          <div className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-900">
            {copy("정확한 시간 측정이 필요한 경우 참고하세요. 브라우저가 백그라운드 탭의 실행을 제한하거나 기기가 절전 모드에 들어가면 화면의 카운트다운과 알림이 늦어질 수 있습니다. 중요한 실험이나 공식 시간 측정에는 별도의 시계를 함께 사용하세요.","Timing note: Browsers may throttle background tabs, and device sleep can delay the displayed countdown or alert. Use a separate clock for experiments or other situations that require precise timekeeping.","時間計測に関する注意：ブラウザーがバックグラウンドタブの動作を制限したり、端末がスリープ状態になったりすると、表示や通知が遅れる場合があります。正確な計測には別の時計も使用してください。","计时提示：浏览器可能会限制后台标签页运行，设备进入睡眠状态也可能导致倒计时或提醒延迟。需要精确计时时，请同时使用独立时钟。")}
          </div>
        </section>}

        {standalone && <section className="mt-4 rounded-2xl border border-slate-200 bg-white shadow-sm">
          <h2 className="border-b border-slate-100 px-5 py-4 font-extrabold text-slate-800">{copy("자주 묻는 질문","Frequently asked questions","よくある質問","常见问题")}</h2>
          {(ko ? [["온라인 타이머는 무료인가요?","네. 별도 설치나 회원가입 없이 무료로 사용할 수 있습니다."],["원하는 시간을 직접 설정할 수 있나요?","네. 직접 설정을 눌러 시간, 분, 초를 입력하면 원하는 시간으로 설정할 수 있습니다."],["타이머가 끝나면 소리가 나나요?","소리 설정이 켜져 있으면 종료 시 알림음이 재생됩니다."],["모바일에서도 사용할 수 있나요?","네. 휴대폰과 태블릿에서도 사용할 수 있습니다."]] : [["Is the online timer free?","Yes. It is free to use without installation or sign-up."],["Can I set a custom duration?","Yes. Choose Custom and enter hours, minutes, and seconds."],["Will the timer play a sound?","When sound is enabled, an alert sound plays when the timer finishes."],["Can I use it on mobile?","Yes. It works on phones and tablets as well as desktop browsers."]]).map(([q,a])=><details key={q} className="border-b border-slate-100 px-5 last:border-b-0"><summary className="cursor-pointer py-4 text-sm font-bold text-slate-700">{q}</summary><p className="pb-4 text-sm leading-6 text-slate-600">{a}</p></details>)}
        </section>}

        {standalone && <nav className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 text-center">
          <p className="text-sm font-bold text-slate-700">{copy("다른 도구도 사용해 보세요","Try more tools","他のツールもお試しください","试试其他工具")}</p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {[["/time-calculator",ko?"시간 계산기":"Time Calculator"],["/calculator",ko?"복합 계산기":"Calculator"],["/text-tools",ko?"텍스트 도구":"Text Tools"],["/qr-code","QR Code"]].map(([href,label])=><a key={href} href={href} className="min-h-10 rounded-xl bg-slate-100 px-3 py-2 text-xs font-bold text-slate-600 hover:bg-blue-50 hover:text-blue-700">{label}</a>)}
          </div>
        </nav>}
        {standalone && <SupportCTA />}
        {standalone && <footer className="py-6 text-center text-xs text-slate-400">ToolMingle · {copy("온라인 타이머","Online Timer","オンラインタイマー","在线计时器")}</footer>}
      </div>
    </main>
  );
}
