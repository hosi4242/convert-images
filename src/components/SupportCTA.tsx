import { Coffee } from "lucide-react";
import { useI18n } from "@/i18n/I18nContext";

const SUPPORT_URL = "https://buymeacoffee.com/hosi4242";

export function SupportButton() {
  const { language } = useI18n();
  const ko = language === "ko";
  return (
    <a href={SUPPORT_URL} target="_blank" rel="noopener noreferrer"
      aria-label={ko ? "ToolMingle 후원하기" : "Support ToolMingle"}
      className="inline-flex min-h-9 items-center justify-center gap-1 rounded-lg border border-amber-300/80 bg-amber-400 px-2.5 py-1 text-xs font-extrabold text-amber-950 shadow-sm shadow-blue-900/10 transition hover:-translate-y-px hover:bg-amber-500 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-600">
      <Coffee className="h-3.5 w-3.5" aria-hidden="true" />
      {ko ? "후원하기" : "Support"}
    </a>
  );
}

export default function SupportCTA() {
  const { language } = useI18n();
  const ko = language === "ko";

  return (
    <section className="mx-auto my-6 w-full max-w-2xl rounded-2xl border border-amber-200/80 bg-gradient-to-r from-amber-50 to-orange-50 px-3 py-3.5 text-center shadow-sm sm:px-5 sm:py-4" aria-labelledby="support-toolmingle-title">
      <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-amber-100 text-amber-700">
        <Coffee className="h-4 w-4" aria-hidden="true" />
      </div>
      <h2 id="support-toolmingle-title" className="mt-2 text-sm font-extrabold text-slate-800">
        {ko ? "ToolMingle을 응원해 주세요" : "Support ToolMingle"}
      </h2>
      <p className="mx-auto mt-1 max-w-lg text-xs leading-5 text-slate-600">
        {ko
          ? "여러분의 후원은 누구나 사용할 수 있는 무료 온라인 도구를 유지하고 더 나은 서비스로 발전시키는 데 도움이 됩니다."
          : "Your support helps us maintain and improve useful online tools that remain free for everyone."}
      </p>
      <a
        href={SUPPORT_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ko ? "Buy Me a Coffee에서 ToolMingle 후원하기" : "Support ToolMingle on Buy Me a Coffee"}
        className="mt-3 inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg bg-amber-400 px-4 py-2 text-xs font-extrabold text-amber-950 shadow-sm transition hover:bg-amber-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
      >
        <Coffee className="h-4 w-4" aria-hidden="true" />
        {ko ? "후원하기" : "Buy us a coffee"}
      </a>
      <p className="mt-1.5 text-[10px] leading-4 text-slate-500">
        {ko ? "후원은 선택 사항이며 모든 도구는 계속 무료로 제공됩니다." : "Support is optional. All tools remain free to use."}
      </p>
    </section>
  );
}
