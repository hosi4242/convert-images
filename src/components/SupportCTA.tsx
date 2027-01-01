import { Coffee } from "lucide-react";
import { useI18n } from "@/i18n/I18nContext";

const SUPPORT_URL = "https://buymeacoffee.com/hosi4242";

export default function SupportCTA() {
  const { language } = useI18n();
  const ko = language === "ko";

  return (
    <section className="mx-auto mt-6 max-w-3xl rounded-2xl border border-amber-200/80 bg-gradient-to-r from-amber-50 to-orange-50 px-5 py-5 text-center shadow-sm sm:px-7" aria-labelledby="support-toolmingle-title">
      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-700">
        <Coffee className="h-5 w-5" aria-hidden="true" />
      </div>
      <h2 id="support-toolmingle-title" className="mt-3 text-base font-extrabold text-slate-800">
        {ko ? "ToolMingle을 응원해 주세요" : "Support ToolMingle"}
      </h2>
      <p className="mx-auto mt-1.5 max-w-xl text-sm leading-6 text-slate-600">
        {ko
          ? "여러분의 후원은 누구나 사용할 수 있는 무료 온라인 도구를 유지하고 더 나은 서비스로 발전시키는 데 도움이 됩니다."
          : "Your support helps us maintain and improve useful online tools that remain free for everyone."}
      </p>
      <a
        href={SUPPORT_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ko ? "Buy Me a Coffee에서 ToolMingle 후원하기" : "Support ToolMingle on Buy Me a Coffee"}
        className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-extrabold text-amber-950 shadow-sm transition hover:bg-amber-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
      >
        <Coffee className="h-4 w-4" aria-hidden="true" />
        {ko ? "후원하기" : "Buy us a coffee"}
      </a>
      <p className="mt-2 text-[11px] leading-5 text-slate-500">
        {ko ? "후원은 선택 사항이며 모든 도구는 계속 무료로 제공됩니다." : "Support is optional. All tools remain free to use."}
      </p>
    </section>
  );
}
