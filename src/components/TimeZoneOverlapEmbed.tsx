import { useEffect, useRef } from "react";
import { useI18n } from "@/i18n/I18nContext";

const TOOL_URL = "https://time-zone-overlap.hosi4242.workers.dev/";

export default function TimeZoneOverlapEmbed() {
  const { language } = useI18n();
  const ko = language === "ko";
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    iframeRef.current?.contentWindow?.postMessage(
      { type: "toolmingle-language", language },
      "https://time-zone-overlap.hosi4242.workers.dev",
    );
  }, [language]);

  const syncLanguage = () => {
    iframeRef.current?.contentWindow?.postMessage(
      { type: "toolmingle-language", language },
      "https://time-zone-overlap.hosi4242.workers.dev",
    );
  };

  return (
    <section className="mb-8" aria-label={ko ? "시간대 겹침 도구" : "Time zone overlap tool"}>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <iframe
          ref={iframeRef}
          src={`${TOOL_URL}?embed=1&lang=${language}`}
          onLoad={syncLanguage}
          title={ko ? "시간대 겹침 찾기 도구" : "Time Zone Overlap Finder"}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="fullscreen"
          className="block h-[980px] w-full border-0 sm:h-[920px]"
        />
      </div>
      <div className="mt-3 flex flex-col gap-2 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-6 text-slate-600">
          {ko
            ? "도구가 이 페이지 안에서 표시되지 않거나 화면이 제대로 작동하지 않으면 새 창에서 직접 열어 사용할 수 있습니다."
            : "If the tool does not appear or work correctly in this embedded view, open it directly in a new tab."}
        </p>
        <a
          href={TOOL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700"
        >
          {ko ? "새 창에서 도구 열기" : "Open tool in a new tab"}
        </a>
      </div>
    </section>
  );
}
