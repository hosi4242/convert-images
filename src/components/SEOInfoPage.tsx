import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect } from "react";
import LanguageSelector from "@/components/LanguageSelector";
import SupportCTA, { SupportButton } from "@/components/SupportCTA";
import { useI18n } from "@/i18n/I18nContext";
import { faqItems, pages, practicalGuides, toolEntry, toolKeys, usageExamples, type PageKey } from "@/components/seoPageData";
import ImageConverterTool from "@/components/ImageConverterTool";
import SEOImageCompressor from "@/components/SEOImageCompressor";
import SEOImageResizer from "@/components/SEOImageResizer";
import SEOImageEditor from "@/components/SEOImageEditor";
import TimeZoneOverlapPlanner from "@/components/TimeZoneOverlapPlanner";
import CupToGramCalculator from "@/components/CupToGramCalculator";

export default function SEOInfoPage({ page }: { page: PageKey }) {
  const { language } = useI18n();
  const data=pages[page][language] ?? pages[page].en!;
  const Icon=data.icon;

  useEffect(()=>{
    document.documentElement.lang=language;
    document.title=data.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content",data.description);
    const canonicalUrl = `https://toolmingle.dev${window.location.pathname.replace(/\/$/, "") || "/"}`;
    document.querySelector('link[rel="canonical"]')?.setAttribute("href",canonicalUrl);

    const setMeta=(selector:string,attr:string,value:string)=>{
      let meta=document.querySelector(selector) as HTMLMetaElement|null;
      if(!meta){
        meta=document.createElement("meta");
        meta.setAttribute(attr==="property" ? "property" : "name", selector.includes("property=") ? selector.match(/property="([^"]+)"/)?.[1] ?? "" : selector.match(/name="([^"]+)"/)?.[1] ?? "");
        document.head.appendChild(meta);
      }
      meta.setAttribute("content",value);
    };
    setMeta('meta[property="og:title"]',"property",data.title);
    setMeta('meta[property="og:description"]',"property",data.description);
    setMeta('meta[property="og:url"]',"property",canonicalUrl);
    setMeta('meta[property="og:type"]',"property","website");
    setMeta('meta[name="twitter:card"]',"name","summary");
    setMeta('meta[name="twitter:title"]',"name",data.title);
    setMeta('meta[name="twitter:description"]',"name",data.description);

    const existing=document.getElementById("toolmingle-seo-jsonld");
    existing?.remove();
    const faq=faqItems[page]?.[language] ?? faqItems[page]?.en ?? [];
    const breadcrumb={
      "@type":"BreadcrumbList",
      "itemListElement":[
        {"@type":"ListItem","position":1,"name":language==="ko" ? "도구" : "Tools","item":"https://toolmingle.dev"+"/"},
        {"@type":"ListItem","position":2,"name":data.heading,"item":canonicalUrl}
      ]
    };
    const graph: Record<string, unknown>[]=[{
      "@type":"WebPage",
      "@id":canonicalUrl+"#webpage",
      "name":data.title,
      "description":data.description,
      "url":canonicalUrl,
      "inLanguage":language==="ko" ? "ko-KR" : "en-US",
      "isPartOf":{"@type":"WebSite","name":"ToolMingle","url":"https://toolmingle.dev"},
      "breadcrumb":{"@id":canonicalUrl+"#breadcrumb"}
    },{
      ...breadcrumb,
      "@id":canonicalUrl+"#breadcrumb"
    }];
    if(faq.length>0){
      graph.push({
        "@type":"FAQPage",
        "@id":canonicalUrl+"#faq",
        "mainEntity":faq.map(item=>({
          "@type":"Question",
          "name":item.q,
          "acceptedAnswer":{"@type":"Answer","text":item.a}
        }))
      });
    }
    const schema={"@context":"https://schema.org","@graph":graph};
    const script=document.createElement("script");
    script.id="toolmingle-seo-jsonld";
    script.type="application/ld+json";
    script.textContent=JSON.stringify(schema);
    document.head.appendChild(script);
  },[language,data,page]);

  
  const relatedMap: Partial<Record<PageKey, PageKey[]>> = {
    "image-converter":["image-compressor","image-resizer","image-size-compare","image-dpi-calculator"],
    "image-compressor":["image-converter","image-resizer","image-size-compare","image-dpi-calculator"],
    "image-resizer":["image-converter","image-compressor","image-dpi-calculator","image-size-compare"],
    "image-size-compare":["image-compressor","image-converter","image-resizer","image-dpi-calculator"],
    "image-dpi-calculator":["image-resizer","image-converter","image-compressor","image-size-compare"],
    "image-editor":["image-resizer","image-converter","batch-converter","image-compressor"],
    "batch-converter":["image-converter","image-compressor","image-size-compare","image-editor"],
    "qr-code":["text-tools","text-cleaner","image-converter"],
    "calculator":["loan-calculator","installment-calculator","unit-converter","time-calculator"],
    "loan-calculator":["installment-calculator","calculator","unit-converter","time-calculator"],
    "installment-calculator":["loan-calculator","calculator","unit-converter","time-calculator"],
    "unit-converter":["calculator","time-calculator","loan-calculator","installment-calculator"],
    "time-calculator":["time-zone-overlap","calculator","unit-converter","loan-calculator"],
    "time-zone-overlap":["time-calculator","calculator","unit-converter","cup-to-gram"],
    "cup-to-gram":["unit-converter","calculator","time-zone-overlap"],
    "text-tools":["text-cleaner","qr-code","calculator"],
    "text-cleaner":["text-tools","qr-code","image-converter"],
    "pdf-tools":["image-converter","image-compressor","image-resizer","image-size-compare"]
  };
  const related=(relatedMap[page] ?? toolKeys.filter(key=>key!==page).slice(0,4)).filter(key=>key!==page);
  const relatedCopy = language === "ko"
    ? {
        heading: "함께 사용하면 좋은 도구",
        description: "이 도구와 함께 사용하면 관련 작업을 더 쉽게 완성할 수 있습니다."
      }
    : {
        heading: "Useful related tools",
        description: "These tools can help you complete related tasks more easily."
      };
  const infoPages: PageKey[]=["about","privacy","terms","contact"];
  const label=(ko:string,en:string)=>language==="ko"?ko:en;

  return (
    <main className="min-h-screen bg-slate-50 px-3 py-5 sm:px-4 sm:py-10">
      <div className={`mx-auto ${(page === "time-zone-overlap" || page === "cup-to-gram") ? "max-w-5xl" : "max-w-4xl"}`}>
        <div className="mb-3 flex items-center justify-between gap-2"><SupportButton /><LanguageSelector light /></div>
        <header className="mb-5 rounded-3xl bg-gradient-to-br from-blue-600 via-sky-500 to-cyan-400 px-5 py-7 text-white shadow-lg sm:px-10 sm:py-9">
          <div className="mb-4 inline-flex rounded-xl bg-white/15 p-3"><Icon className="h-7 w-7"/></div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{data.heading}</h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-blue-50 sm:text-base">{data.intro}</p>
        </header>

        <article className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-8">
          {page === "image-converter" && <div className="mb-8"><ImageConverterTool /></div>}
          {page === "image-compressor" && <SEOImageCompressor />}
          {page === "image-resizer" && <SEOImageResizer />}
          {page === "image-editor" && <SEOImageEditor />}
          {page === "time-zone-overlap" && <TimeZoneOverlapPlanner />}
          {page === "cup-to-gram" && <CupToGramCalculator />}
          {data.sections.map(([title,body])=>(
            <section key={title} className="border-b border-slate-100 py-5 first:pt-0 last:border-b-0 last:pb-0">
              <h2 className="text-base font-extrabold text-slate-800 sm:text-lg">{title}</h2>
              <p className="mt-2 text-sm leading-7 text-slate-600 break-words">
                {title===(language==="ko"?"문의 이메일":"Email") ? <a className="font-semibold text-blue-600 hover:underline" href="mailto:lucidpoverty@gmail.com">lucidpoverty@gmail.com</a> : body}
                {title===(language==="ko"?"4. Google의 데이터 이용 및 쿠키":"4. Google data and cookies") && <> <a className="font-semibold text-blue-600 hover:underline" href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">Google data use</a> · <a className="font-semibold text-blue-600 hover:underline" href="https://adssettings.google.com/" target="_blank" rel="noreferrer">Google Ads Settings</a></>}
              </p>
            </section>
          ))}

          {practicalGuides[page]?.[language] && (
            <section className="mt-7 rounded-2xl border border-blue-100 bg-blue-50/60 p-4 sm:p-5">
              <h2 className="font-bold text-slate-800">{label("계산·처리 기준과 확인할 점","How this tool works")}</h2>
              <p className="mt-2 text-sm leading-7 text-slate-600">{practicalGuides[page]?.[language] ?? practicalGuides[page]?.en}</p>
            </section>
          )}

          {!infoPages.includes(page) && usageExamples[page] && (
            <section className="mt-7 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <h2 className="font-bold text-slate-800">{label("사용 예시","Examples")}</h2>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                {(usageExamples[page]?.[language] ?? usageExamples[page]?.en ?? []).map((example, index) => <li key={index} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-blue-500" />{example}</li>)}
              </ul>
            </section>
          )}

          {!infoPages.includes(page) && faqItems[page] && (
            <section className="mt-5 rounded-2xl border border-slate-200 bg-white">
              <h2 className="border-b border-slate-100 px-4 py-4 font-bold text-slate-800 sm:px-5">{label("자주 묻는 질문","Frequently asked questions")}</h2>
              <div className="divide-y divide-slate-100">
                {(faqItems[page]?.[language] ?? faqItems[page]?.en ?? []).map((item, index) => (
                  <details key={index} className="group px-4 sm:px-5">
                    <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-3 py-3 text-sm font-semibold text-slate-700 marker:hidden">
                      <span>{item.q}</span>
                      <span className="text-slate-400 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                    </summary>
                    <p className="pb-4 text-sm leading-6 text-slate-600">{item.a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {!infoPages.includes(page) && page !== "image-converter" && page !== "image-compressor" && page !== "image-resizer" && page !== "image-editor" && page !== "time-zone-overlap" && page !== "cup-to-gram" && (
            <div className="mt-7 rounded-2xl border border-blue-100 bg-blue-50/70 p-4 sm:p-5">
              <h2 className="font-bold text-slate-800">{label("바로 사용하기","Use the tool")}</h2>
              <p className="mt-1 text-sm leading-6 text-slate-600">{label("버튼을 누르면 이 기능이 선택된 상태로 열립니다. 필요한 값을 입력하거나 파일을 추가해 결과를 확인하세요.","This opens the home page with this tool selected. Enter the requested values or add a file to see your result.")}</p>
              <a href={`/?tool=${toolEntry[page] ?? page}`} className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700">
                {label("도구 사용하기","Use tool")} <ArrowRight className="h-4 w-4"/>
              </a>
            </div>
          )}

          <div className="mt-8 border-t border-slate-100 pt-5">
            <a href="/" className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">
              <ArrowLeft className="h-4 w-4"/> {label("메인 도구로 돌아가기","Back to tools")}
            </a>
          </div>
        </article>

        {related.length>0 && (
          <nav className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5" aria-label={relatedCopy.heading}>
            <h2 className="font-bold text-slate-800">{relatedCopy.heading}</h2>
            <p className="mt-1 text-sm leading-6 text-slate-500">{relatedCopy.description}</p>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
              {related.map(key=><a key={key} href={`/${key}`} aria-label={label(`${(pages[key][language] ?? pages[key].en!).heading} 페이지로 이동`,`Open ${(pages[key][language] ?? pages[key].en!).heading}`)} className="min-h-11 rounded-xl bg-slate-100 px-3 py-2 text-center text-xs font-semibold leading-5 text-slate-600 hover:bg-blue-50 hover:text-blue-700">{(pages[key][language] ?? pages[key].en!).heading}</a>)}
            </div>
          </nav>
        )}

        <SupportCTA />
        <footer className="mt-6 text-center text-xs text-slate-400">
          <nav className="flex flex-wrap justify-center gap-x-4 gap-y-2">
            <a href="/about" className="hover:text-slate-600">{label("사이트 소개","About")}</a>
            <a href="/privacy" className="hover:text-slate-600">{label("개인정보처리방침","Privacy")}</a>
            <a href="/terms" className="hover:text-slate-600">{label("이용약관","Terms")}</a>
            <a href="/contact" className="hover:text-slate-600">{label("문의하기","Contact")}</a>
          </nav>
        </footer>
      </div>
    </main>
  );
}

