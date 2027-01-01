import { lazy, Suspense, useState, useCallback } from "react";
import { AlertCircle, Home, Image as ImageIcon, QrCode, Calculator, Type, FileText, Clock3, Sparkles, ShieldCheck, ChefHat, ExternalLink } from "lucide-react";
import UploadBox from "@/components/UploadBox";
import ConversionSettings from "@/components/ConversionSettings";
import ResultComparison from "@/components/ResultComparison";
const ImageCompressor = lazy(() => import("@/components/ImageCompressor"));
const ImageResizer = lazy(() => import("@/components/ImageResizer"));
const QRGenerator = lazy(() => import("@/components/QRGenerator"));
const CompoundCalculator = lazy(() => import("@/components/CompoundCalculator"));
const TextCounter = lazy(() => import("@/components/TextCounter"));
const ImageEditor = lazy(() => import("@/components/ImageEditor"));
const BatchConverter = lazy(() => import("@/components/BatchConverter"));
const ImageSizeCompare = lazy(() => import("@/components/ImageSizeCompare"));
const ImageDpiCalculator = lazy(() => import("@/components/ImageDpiCalculator"));
const TextCleaner = lazy(() => import("@/components/TextCleaner"));
const PDFTools = lazy(() => import("@/components/PDFTools"));
const CupToGramCalculator = lazy(() => import("@/components/CupToGramCalculator"));
import InfoPages from "@/components/InfoPages";
import InfoPageNav, { type InfoPageKey } from "@/components/InfoPageNav";
import SEOInfoPage from "@/components/SEOInfoPage";
import { getSEOPage, pages, practicalGuides, usageExamples, faqItems, toolKeys } from "@/components/seoPageData";
import TimerPage from "@/components/TimerPage";
import { convertImage, isSupportedImage, createPreviewUrl, isHeicFile, type ImageFormat, type ConversionResult } from "@/utils/imageConverter";
import type { UploadedImage } from "@/types";
import { useI18n } from "@/i18n/I18nContext";
import LanguageSelector from "@/components/LanguageSelector";
import SupportCTA, { SupportButton } from "@/components/SupportCTA";

const MAX_FILE_SIZE = 50 * 1024 * 1024;
const CONVERSION_QUALITY = 0.9;

type Category = "image" | "qr" | "calculator" | "text" | "pdf" | "time" | "cup";
type ImageMode = "convert" | "compress" | "resize" | "edit" | "batch" | "compare" | "dpi";
type TextMode = "counter" | "cleaner";
type CalculatorMode = "basic" | "percent" | "discount" | "vat" | "date" | "unit" | "ratio" | "change" | "margin" | "loan" | "installment" | "time";

function App() {
  const pathname = window.location.pathname.replace(/\/$/, "");
  if (pathname === "/timer") return <TimerPage />;
  const seoPage = getSEOPage(pathname);
  if (seoPage) return <SEOInfoPage page={seoPage} />;
  return <MainApp />;
}

function MainApp() {
  const { t, language } = useI18n();
  const ko = language === "ko";
  const copy = (k: string, e: string, j?: string, z?: string) => { void j; void z; return ko ? k : e; };
  const requestedTool = new URLSearchParams(window.location.search).get("tool");
  const [category, setCategory] = useState<Category>(() => {
    if (requestedTool === "qr-code") return "qr";
    if (["calculator", "loan-calculator", "installment-calculator", "unit-converter", "time-calculator"].includes(requestedTool ?? "")) return "calculator";
    if (["text-tools", "text-cleaner"].includes(requestedTool ?? "")) return "text";
    if (requestedTool === "pdf-tools") return "pdf";
    if (requestedTool === "cup-to-gram") return "cup";
    return "image";
  });
  const [imageMode, setImageMode] = useState<ImageMode>(() => ({
    "image-compressor": "compress",
    "image-resizer": "resize",
    "image-size-compare": "compare",
    "image-dpi-calculator": "dpi",
    "image-editor": "edit",
    "batch-converter": "batch",
  }[requestedTool ?? ""] as ImageMode | undefined) ?? "convert");
  const [textMode, setTextMode] = useState<TextMode>(() => requestedTool === "text-cleaner" ? "cleaner" : "counter");
  const calculatorMode = ({
    "loan-calculator": "loan",
    "installment-calculator": "installment",
    "unit-converter": "unit",
    "time-calculator": "time",
  } as const)[requestedTool as "loan-calculator" | "installment-calculator" | "unit-converter" | "time-calculator"] ?? "basic";
  const [activeCalculatorMode, setActiveCalculatorMode] = useState<CalculatorMode>(calculatorMode);
  const [uploadedImage, setUploadedImage] = useState<UploadedImage | null>(null);
  const [format, setFormat] = useState<ImageFormat>("webp");
  const [isConverting, setIsConverting] = useState(false);
  const [result, setResult] = useState<ConversionResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [infoPage, setInfoPage] = useState<InfoPageKey | null>(null);
  const [recentTools, setRecentTools] = useState<string[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("toolmingle-recent-tools") || "[]");
      return Array.isArray(saved) ? saved.filter((item): item is string => typeof item === "string").slice(0, 6) : [];
    } catch {
      return [];
    }
  });

  const rememberTool = (id: string) => {
    setRecentTools((prev) => {
      const next = [id, ...prev.filter((item) => item !== id)].slice(0, 6);
      localStorage.setItem("toolmingle-recent-tools", JSON.stringify(next));
      return next;
    });
  };

  const handleFileSelect = useCallback(async (file: File) => {
    setError(null);
    setResult(null);
    if (!isSupportedImage(file)) { setError(t.errorUnsupportedFormat); return; }
    if (file.size > MAX_FILE_SIZE) { setError(t.errorFileTooLarge); return; }
    try {
      const previewUrl = await createPreviewUrl(file);
      const img = new Image();
      img.onload = () => setUploadedImage({ file, previewUrl, width: img.naturalWidth, height: img.naturalHeight, size: file.size });
      img.onerror = () => { URL.revokeObjectURL(previewUrl); setError(t.errorImageLoadFailed); };
      img.src = previewUrl;
    } catch {
      setError(isHeicFile(file) ? t.errorHeicLoadFailed : t.errorImageLoadFailed);
    }
  }, [t]);

  const handleConvert = useCallback(async () => {
    if (!uploadedImage) return;
    setIsConverting(true); setError(null);
    try { setResult(await convertImage(uploadedImage.file, format, CONVERSION_QUALITY)); }
    catch { setError(format === "avif" ? t.errorAvifNotSupported : t.errorConversionFailed); }
    finally { setIsConverting(false); }
  }, [uploadedImage, format, t]);

  const resetImage = useCallback(() => {
    if (uploadedImage) URL.revokeObjectURL(uploadedImage.previewUrl);
    setUploadedImage(null); setResult(null); setError(null);
  }, [uploadedImage]);

  const selectCategory = (next: Category) => {
    setCategory(next);
    setInfoPage(null);
    setError(null);
    if (next !== "image") resetImage();
  };

  const categoryButton = (active: boolean) =>
    `group flex min-h-[4.75rem] flex-col items-center justify-center gap-1 rounded-2xl px-1.5 py-2 text-[11px] font-bold leading-tight transition-all sm:min-h-24 sm:px-2.5 sm:py-3 sm:text-sm ${active ? "bg-white text-blue-700 shadow-lg ring-1 ring-blue-100" : "text-gray-500 hover:-translate-y-0.5 hover:bg-white/90 hover:text-gray-700"}`;

  const subButton = (active: boolean) =>
    `group flex min-h-11 items-center justify-center gap-1.5 rounded-xl px-2 py-2.5 text-center text-xs font-bold leading-tight transition-all sm:px-3 sm:text-sm ${active ? "bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-sm" : "bg-white/70 text-gray-600 hover:bg-white"}`;


  const activeGuideKey = category === "cup" ? "cup-to-gram" : category === "image"
    ? ({convert:"image-converter",compress:"image-compressor",resize:"image-resizer",edit:"image-editor",batch:"batch-converter",compare:"image-size-compare",dpi:"image-dpi-calculator"} as const)[imageMode]
    : category === "pdf" ? "pdf-tools" : category === "qr" ? "qr-code" : category === "calculator" ? ({loan:"loan-calculator",installment:"installment-calculator",unit:"unit-converter",time:"time-calculator"} as const)[activeCalculatorMode as "loan" | "installment" | "unit" | "time"] ?? "calculator" : category === "text" ? (textMode === "cleaner" ? "text-cleaner" : "text-tools") : null;
  return (
    <div className="min-h-screen">
      <header className="relative overflow-hidden border-b border-blue-100/50 bg-gradient-to-br from-blue-600 via-sky-500 to-cyan-400 shadow-lg shadow-blue-200/30">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="relative mx-auto max-w-5xl px-4 py-5 sm:py-7">
          <div className="flex items-center justify-between gap-2">
            <SupportButton />
            {uploadedImage && (
              <button type="button" onClick={resetImage} className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/30">
                <Home className="h-4 w-4" />{t.homeButton}
              </button>
            )}
            <LanguageSelector compact />
          </div>
          <div className="mx-auto max-w-3xl py-6 text-center sm:py-8">
            <div className="mb-2 text-2xl font-black tracking-tight text-white drop-shadow-sm sm:text-3xl">
              ToolMingle
            </div>
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              {copy("무료 · 간편 · 브라우저에서 바로 사용","Free · Simple · Browser-based","無料 · 簡単 · ブラウザですぐ使える","免费 · 简单 · 浏览器直接使用")}
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-white drop-shadow-sm sm:text-4xl">
              {copy("필요한 도구를 한곳에서","All the tools you need, in one place","必要なツールをひとつに","所需工具一站式使用")}
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-blue-50 sm:text-base">
              {copy("이미지부터 PDF, QR 코드, 생활 계산, 요리 계량, 온라인 타이머까지. 설치와 회원가입 없이 브라우저에서 간편하게 이용하세요.","Images, PDFs, QR codes, everyday calculations, kitchen measurements, and online timers — all in your browser, with no installation or sign-up.","画像、PDF、QRコード、計算、オンラインタイマーまで。インストールや登録なしでブラウザから利用できます。","图片、PDF、二维码、日常计算和在线计时器，无需安装或注册即可在浏览器中使用。")}
            </p>
            </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-5 sm:py-7">


        <section className="mb-5">
          <div className="mb-3 flex items-end justify-between gap-3 px-1">
            <div><h2 className="text-lg font-extrabold text-slate-800 sm:text-xl">{copy("주요 도구","Main tools","主なツール","主要工具")}</h2></div>
          </div>

          <nav className="grid grid-cols-2 gap-2 rounded-2xl border border-white/70 bg-white/65 p-2.5 shadow-lg shadow-slate-200/40 backdrop-blur-sm sm:grid-cols-3 sm:gap-2.5 sm:p-2.5">
            <button type="button" onClick={() => selectCategory("image")} className={categoryButton(category === "image")}>
              <ImageIcon className={`h-6 w-6 transition-transform group-hover:scale-105 ${category === "image" ? "text-blue-600" : "text-slate-400"}`} />
              <span className="whitespace-nowrap">{copy("이미지 도구","Image Tools","画像ツール","图片工具")}</span>
              <span className={`whitespace-nowrap text-[10px] font-medium ${category === "image" ? "text-blue-500" : "text-slate-400"}`}>{ko ? "변환 · 압축 · 편집" : "Convert · Compress · Edit"}</span>
            </button>
            <button type="button" onClick={() => { selectCategory("qr"); rememberTool("qr"); }} className={categoryButton(category === "qr")}>
              <QrCode className={`h-6 w-6 transition-transform group-hover:scale-105 ${category === "qr" ? "text-blue-600" : "text-slate-400"}`} />
              <span className="whitespace-nowrap">{copy("QR 코드","QR Code","QRコード","二维码")}</span>
              <span className={`whitespace-nowrap text-[10px] font-medium ${category === "qr" ? "text-blue-500" : "text-slate-400"}`}>{ko ? "URL · 텍스트 · Wi-Fi" : "URL · Text · Wi-Fi"}</span>
            </button>
            <button type="button" onClick={() => { selectCategory("calculator"); setActiveCalculatorMode("basic"); rememberTool("calculator"); }} className={categoryButton(category === "calculator")}>
              <Calculator className={`h-6 w-6 transition-transform group-hover:scale-105 ${category === "calculator" ? "text-blue-600" : "text-slate-400"}`} />
              <span className="whitespace-nowrap">{copy("복합 계산기","Calculator","計算ツール","计算器")}</span>
              <span className={`whitespace-nowrap text-[10px] font-medium ${category === "calculator" ? "text-blue-500" : "text-slate-400"}`}>{ko ? "비율 · 할인 · 부가세" : "Percent · Discount · VAT"}</span>
            </button>
            <button type="button" onClick={() => { selectCategory("text"); rememberTool("text"); }} className={categoryButton(category === "text")}>
              <Type className={`h-6 w-6 transition-transform group-hover:scale-105 ${category === "text" ? "text-blue-600" : "text-slate-400"}`} />
              <span className="whitespace-nowrap">{copy("텍스트 도구","Text Tools","テキストツール","文本工具")}</span>
              <span className={`whitespace-nowrap text-[10px] font-medium ${category === "text" ? "text-blue-500" : "text-slate-400"}`}>{ko ? "글자 수 · 바이트" : "Characters · Bytes"}</span>
            </button>
            <button type="button" onClick={() => { selectCategory("time"); rememberTool("timer"); }} className={categoryButton(category === "time")}>
              <Clock3 className={`h-6 w-6 transition-transform group-hover:scale-105 ${category === "time" ? "text-blue-600" : "text-slate-400"}`} />
              <span className="whitespace-nowrap">{copy("온라인 타이머","Online Timer","オンラインタイマー","在线计时器")}</span>
              <span className={`whitespace-nowrap text-[10px] font-medium ${category === "time" ? "text-blue-500" : "text-slate-400"}`}>{ko ? "1~60분 · 직접 설정 · 전체화면" : "1–60 min · Custom · Fullscreen"}</span>
            </button>
            <button type="button" onClick={() => { selectCategory("cup"); rememberTool("cup"); }} className={categoryButton(category === "cup")} aria-label={ko ? "메인 페이지에서 컵 그램 변환기 사용" : "Use Cup to Gram Converter on this page"}>
              <ChefHat className={`h-6 w-6 transition-transform group-hover:scale-105 ${category === "cup" ? "text-blue-600" : "text-slate-400"}`} />
              <span className="whitespace-nowrap">{copy("컵 그램 변환","Cup to Gram")}</span>
              <span className={`whitespace-nowrap text-[10px] font-medium ${category === "cup" ? "text-blue-500" : "text-slate-400"}`}>{ko ? "재료별 요리 계량" : "Ingredient measurements"}</span>
            </button>
          <a href="/time-zone-overlap" className={categoryButton(false)} aria-label={ko ? "시간대 겹침 찾기" : "Time Zone Overlap Finder"}>
              <Clock3 className="h-6 w-6 text-slate-400 transition-transform group-hover:scale-105" />
              <span className="whitespace-nowrap">{copy("시간대 겹침","Time Zone Overlap")}</span>
              <span className="whitespace-nowrap text-[10px] font-medium text-slate-400">{ko ? "해외 회의 시간 조율" : "Global meeting planner"}</span>
            </a>
            <button type="button" onClick={() => { selectCategory("pdf"); rememberTool("pdf"); }} className={categoryButton(category === "pdf")}>
              <FileText className={`h-6 w-6 transition-transform group-hover:scale-105 ${category === "pdf" ? "text-blue-600" : "text-slate-400"}`} />
              <span className="whitespace-nowrap">{copy("PDF 변환","PDF Tools","PDFツール","PDF工具")}</span>
              <span className={`whitespace-nowrap text-[10px] font-medium ${category === "pdf" ? "text-blue-500" : "text-slate-400"}`}>{ko ? "PDF · 이미지" : "PDF · Images"}</span>
            </button>
          </nav>
        </section>

        {recentTools.length > 0 && (
          <section className="mb-5">
            <div className="mb-2 flex items-center justify-between px-1">
              <h2 className="text-sm font-bold text-slate-700">{copy("최근 사용한 도구","Recently used","最近使用したツール","最近使用的工具")}</h2>
              <button type="button" onClick={() => { setRecentTools([]); localStorage.removeItem("toolmingle-recent-tools"); }} className="text-xs font-medium text-slate-400 hover:text-blue-600">
                {copy("기록 지우기","Clear","履歴を消去","清除记录")}
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
              {recentTools.map((id) => {
                const recentMap: Record<string, { ko: string; en: string; category: Category; imageMode?: ImageMode; textMode?: TextMode }> = {
                  image: { ko: "이미지 변환", en: "Image conversion", category: "image", imageMode: "convert" },
                  compress: { ko: "이미지 압축", en: "Image compression", category: "image", imageMode: "compress" },
                  resize: { ko: "이미지 크기 조절", en: "Image resizing", category: "image", imageMode: "resize" },
                  edit: { ko: "이미지 편집", en: "Image editing", category: "image", imageMode: "edit" },
                  batch: { ko: "이미지 일괄 변환", en: "Batch conversion", category: "image", imageMode: "batch" },
                  compare: { ko: "이미지 용량 비교", en: "Image size comparison", category: "image", imageMode: "compare" },
                  dpi: { ko: "DPI 계산", en: "DPI calculator", category: "image", imageMode: "dpi" },
                  qr: { ko: "QR 코드", en: "QR code", category: "qr" },
                  calculator: { ko: "복합 계산기", en: "Calculator", category: "calculator" },
                  text: { ko: "글자 수·바이트", en: "Character counter", category: "text", textMode: "counter" },
                  cleaner: { ko: "텍스트 정리", en: "Text cleaner", category: "text", textMode: "cleaner" },
                  pdf: { ko: "PDF 도구", en: "PDF tools", category: "pdf" },
                  timer: { ko: "온라인 타이머", en: "Online timer", category: "time" },
                  cup: { ko: "컵 그램 변환", en: "Cup to Gram", category: "cup" }
                };
                const item = recentMap[id];
                if (!item) return null;
                return (
                  <button key={id} type="button" onClick={() => {
                    setCategory(item.category);
                    if (item.imageMode) setImageMode(item.imageMode);
                    if (item.textMode) setTextMode(item.textMode);
                    setInfoPage(null);
                    setError(null);
                  }} className="flex min-h-11 items-center justify-center rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-center text-xs font-semibold text-slate-600 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700">
                    {ko ? item.ko : item.en}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {infoPage ? <InfoPages page={infoPage} onBack={() => setInfoPage(null)} /> : <>{category === "image" && (
          <section className="mb-5">
            <div className="mb-2 flex items-center justify-between px-1">
              <h3 className="text-sm font-bold text-slate-700">{ko ? "이미지 도구" : "Image tools"}</h3>
              <span className="text-xs text-slate-400">{ko ? "7가지 기능" : "7 tools"}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              <button type="button" onClick={() => { setImageMode("convert"); setResult(null); rememberTool("image"); }} className={subButton(imageMode === "convert")}><span className="whitespace-nowrap">{t.conversionTab}</span></button>
              <button type="button" onClick={() => { setImageMode("compress"); setResult(null); rememberTool("compress"); }} className={subButton(imageMode === "compress")}><span className="whitespace-nowrap">{t.compressionTab}</span></button>
              <button type="button" onClick={() => { setImageMode("resize"); setResult(null); rememberTool("resize"); }} className={subButton(imageMode === "resize")}><span className="whitespace-nowrap">{t.resizeTab}</span></button>
              <button type="button" onClick={() => { setImageMode("edit"); setResult(null); rememberTool("edit"); }} className={subButton(imageMode === "edit")}><span className="whitespace-nowrap">{ko ? "편집" : "Edit"}</span></button>
              <button type="button" onClick={() => { setImageMode("batch"); setResult(null); rememberTool("batch"); }} className={subButton(imageMode === "batch")}><span className="whitespace-nowrap">{ko ? "일괄 변환" : "Batch"}</span></button>
              <button type="button" onClick={() => { setImageMode("compare"); setResult(null); rememberTool("compare"); }} className={subButton(imageMode === "compare")}><span className="whitespace-nowrap">{ko ? "용량 비교" : "Size compare"}</span></button>
              <button type="button" onClick={() => { setImageMode("dpi"); setResult(null); rememberTool("dpi"); }} className={subButton(imageMode === "dpi")}><span className="whitespace-nowrap">{ko ? "DPI 계산" : "DPI"}</span></button>
            </div>
          </section>
        )}

        {category === "image" && <div className="mb-4 flex items-start gap-2 rounded-xl border border-blue-100/70 bg-blue-50/70 px-4 py-2.5 backdrop-blur-sm">
          <ShieldCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-600" />
          <p className="text-sm leading-5 text-blue-700">{ko ? "이미지 파일은 브라우저에서 처리되며 외부 서버로 업로드하지 않습니다." : "Image files are processed in your browser and are not uploaded to an external server."}</p>
        </div>}

        {category === "text" && (
          <section className="mb-4">
            <div className="mb-2 flex items-center justify-between px-1">
              <h3 className="text-sm font-bold text-slate-700">{ko ? "텍스트 도구" : "Text tools"}</h3>
              <span className="text-xs text-slate-400">{ko ? "2가지 기능" : "2 tools"}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={() => { setTextMode("counter"); rememberTool("text"); }} className={subButton(textMode === "counter")}>{ko ? "글자 수·바이트" : "Character counter"}</button>
              <button type="button" onClick={() => { setTextMode("cleaner"); rememberTool("cleaner"); }} className={subButton(textMode === "cleaner")}>{ko ? "텍스트 정리" : "Text cleaner"}</button>
            </div>
          </section>
        )}

        {category === "cup" && (
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-blue-100 bg-blue-50/70 px-4 py-3">
            <p className="text-sm leading-5 text-blue-800">{ko ? "메인 페이지에서 바로 계산할 수 있습니다. 별도 화면이 필요하면 새 창으로 열어 사용하세요." : "Use the converter right here, or open a separate window when you need more space."}</p>
            <a href="/cup-to-gram" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg border border-blue-200 bg-white px-3 py-2 text-xs font-bold text-blue-700 shadow-sm transition hover:border-blue-300 hover:bg-blue-50">
              {ko ? "새 창에서 열기" : "Open in a new window"} <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}

        {error && <div className="mb-4 flex items-start gap-2 rounded-xl border border-red-100/50 bg-red-50/80 px-4 py-2.5"><AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-600" /><p className="text-sm text-red-700">{error}</p></div>}

        <Suspense fallback={<div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">{ko ? "도구를 불러오는 중..." : "Loading tool..."}</div>}>
          {category === "cup" ? <CupToGramCalculator /> :
          category === "time" ? <TimerPage /> :
          category === "qr" ? <QRGenerator /> :
         category === "calculator" ? <CompoundCalculator initialMode={calculatorMode} onModeChange={setActiveCalculatorMode} /> :
         category === "text" ? (textMode === "cleaner" ? <TextCleaner /> : <TextCounter />) :
         category === "pdf" ? <PDFTools /> :
         imageMode === "batch" ? <BatchConverter /> :
         imageMode === "compare" ? <ImageSizeCompare /> :
         imageMode === "dpi" ? <ImageDpiCalculator /> :
         !uploadedImage ? <UploadBox onFileSelect={handleFileSelect} uploadedImage={null} /> :
         <div className="space-y-4">
           <UploadBox onFileSelect={handleFileSelect} uploadedImage={uploadedImage} />

           {imageMode === "convert" ? (!result
             ? <ConversionSettings format={format} onFormatChange={setFormat} onConvert={handleConvert} isConverting={isConverting} />
             : <ResultComparison originalFile={uploadedImage.file} originalPreviewUrl={uploadedImage.previewUrl} originalWidth={uploadedImage.width} originalHeight={uploadedImage.height} result={result} onDownload={() => {}} onReset={resetImage} />)
             : imageMode === "compress" ? <ImageCompressor uploadedImage={uploadedImage} onReset={resetImage} />
             : imageMode === "resize" ? <ImageResizer uploadedImage={uploadedImage} onReset={resetImage} />
             : <ImageEditor uploadedImage={uploadedImage} onReset={resetImage} />}
         </div>}
        </Suspense>

        {!infoPage && (() => {
          const guide = activeGuideKey ? (pages[activeGuideKey][language] ?? pages[activeGuideKey].en!) : null;
          const practical = activeGuideKey ? (practicalGuides[activeGuideKey]?.[language] ?? practicalGuides[activeGuideKey]?.en) : null;
          const examples = activeGuideKey ? (usageExamples[activeGuideKey]?.[language] ?? usageExamples[activeGuideKey]?.en ?? []) : [];
          const questions = activeGuideKey ? (faqItems[activeGuideKey]?.[language] ?? faqItems[activeGuideKey]?.en ?? []) : [];
          const timer = category === "time" ? {
            heading: ko ? "온라인 타이머 사용 안내" : "Online timer guide",
            intro: ko ? "브라우저에서 카운트다운을 실행합니다. 프리셋을 선택하거나 시간·분·초를 직접 설정해 집중, 휴식, 요리, 운동 등에 활용할 수 있습니다." : "Run a countdown in your browser. Choose a preset or enter hours, minutes, and seconds for focus sessions, breaks, cooking, and exercise.",
            sections: ko ? [["빠른 설정","1·5·10·15·25·30·60분 중 하나를 선택해 시작할 수 있습니다."],["직접 설정","직접 설정에서 시간·분·초를 입력하고 적용하세요. 0보다 큰 시간이 필요합니다."],["일시정지와 초기화","일시정지 후 남은 시간을 유지한 채 다시 시작할 수 있습니다. 초기화하면 설정 시간으로 돌아갑니다."],["알림음과 전체 화면","종료 알림음을 켜거나 끄고 전체 화면으로 시간을 크게 표시할 수 있습니다."],["사용 시 유의사항","기기 절전이나 브라우저 백그라운드 제한이 알림음에 영향을 줄 수 있으므로 중요한 일정에는 별도 알람도 사용하세요."]] : [["Presets","Choose 1, 5, 10, 15, 25, 30, or 60 minutes."],["Custom duration","Enter hours, minutes, and seconds. The duration must be greater than zero."],["Pause and reset","Pause and resume while keeping the remaining time. Reset returns to the configured duration."],["Sound and fullscreen","Toggle the completion sound and use fullscreen to make the countdown easier to see."],["Note","Device power-saving and browser background restrictions may affect sound. Use a separate alarm for critical reminders."]],
            examples: ko ? ["25분 집중 후 5분 휴식하는 작업 주기를 설정할 수 있습니다.","요리나 운동에 필요한 분·초 단위 시간을 설정할 수 있습니다."] : ["Set a 25-minute focus session followed by a 5-minute break.","Use a minutes-and-seconds countdown for cooking or exercise."],
            questions: ko ? [{q:"온라인 타이머는 무료인가요?",a:"네. ToolMingle의 온라인 타이머는 별도 설치나 회원가입 없이 무료로 사용할 수 있습니다."},{q:"원하는 시간을 직접 설정할 수 있나요?",a:"네. 직접 설정을 눌러 시간, 분, 초를 입력하면 원하는 시간으로 설정할 수 있습니다."},{q:"타이머가 끝나면 소리가 나나요?",a:"네. 소리 설정이 켜져 있으면 종료 시 브라우저에서 알림음을 재생합니다."},{q:"모바일에서도 사용할 수 있나요?",a:"네. 휴대폰과 태블릿을 포함한 모바일 화면에 맞게 사용할 수 있습니다."}] : [{q:"Is the online timer free?",a:"Yes. ToolMingle's online timer is free to use without installation or sign-up."},{q:"Can I set a custom duration?",a:"Yes. Choose Custom and enter hours, minutes, and seconds."},{q:"Will the timer play a sound when it ends?",a:"Yes. When sound is enabled, the browser plays an alert sound when the timer finishes."},{q:"Can I use it on mobile?",a:"Yes. The timer is designed to work on phones and tablets as well as desktop browsers."}]
          } : null;
          const data = guide ?? timer;
          if (!data) return null;
          return <section className="mt-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6" aria-labelledby="selected-tool-guide">
            <div className="mb-5"><p className="text-xs font-bold uppercase tracking-wider text-blue-600">{ko ? "상세 사용 안내" : "DETAILED TOOL GUIDE"}</p><h2 id="selected-tool-guide" className="mt-1 text-xl font-extrabold text-slate-800">{data.heading}</h2><p className="mt-2 text-sm leading-7 text-slate-600">{data.intro}</p></div>
            <div className="space-y-5">{data.sections.map(([title,body])=><div key={title}><h3 className="font-bold text-slate-800">{title}</h3><p className="mt-1.5 text-sm leading-7 text-slate-600">{body}</p></div>)}</div>
            {practical && <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50/60 p-4"><h3 className="font-bold text-slate-800">{ko ? "처리 기준과 확인할 점" : "How this tool works"}</h3><p className="mt-2 text-sm leading-7 text-slate-600">{practical}</p></div>}
            {(examples.length>0 || timer) && <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4"><h3 className="font-bold text-slate-800">{ko ? "사용 예시" : "Examples"}</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600">{(timer ? timer.examples : examples).map((v,i)=><li key={i}>{v}</li>)}</ul></div>}
            {(questions.length>0 || timer) && <div className="mt-6 rounded-xl border border-slate-200"><h3 className="border-b border-slate-100 px-4 py-3 font-bold text-slate-800">{ko ? "자주 묻는 질문" : "Frequently asked questions"}</h3><div className="divide-y divide-slate-100">{(timer ? timer.questions : questions).map((q,i)=><details key={i} className="group px-4"><summary className="flex min-h-12 cursor-pointer items-center justify-between gap-3 py-3 text-sm font-semibold text-slate-700 marker:hidden"><span>{q.q}</span><span className="text-slate-400" aria-hidden="true">+</span></summary><p className="pb-4 text-sm leading-6 text-slate-600">{q.a}</p></details>)}</div></div>}
            {(activeGuideKey || timer) && <div className="mt-5"><a href={activeGuideKey ? `/${activeGuideKey}` : "/timer"} className="text-sm font-semibold text-blue-600 hover:underline">{ko ? "상세 안내 페이지 보기" : "View the full tool guide"} →</a></div>}
          </section>;
        })()}        </>}
        <SupportCTA />
        <footer className="mt-6 border-t border-slate-200/60 pt-5 pb-6 text-center text-xs leading-5 text-gray-500">
          <p>{ko ? "ToolMingle · 이미지 · QR · 계산 · 시간대 겹침 · 텍스트 · 타이머 · PDF" : "ToolMingle · Image · QR · Calculator · Time Zone Overlap · Kitchen Measurements · Timer · Text · PDF"}</p>
          <p className="mt-1">{ko ? "설치 없이 브라우저에서 간편하게 이용하세요." : "Simple browser-based tools with no installation required."}</p>
          <p className="mt-2 text-[11px] leading-5 text-slate-400">{ko ? "무료 온라인 이미지·QR·계산·시간대 조율·요리 계량·텍스트·PDF·타이머 도구를 제공합니다." : "Free online tools for images, QR codes, calculations, time-zone planning, kitchen measurements, text, PDFs, and timers."}</p>
          <nav className="mt-3 flex flex-wrap justify-center gap-x-3 gap-y-1.5" aria-label={ko ? "도구 안내" : "Tool guides"}>
            {[
              ...toolKeys.map((key) => ({
                href: `/${key}`,
                label: (pages[key][language] ?? pages[key].en!).heading
              })),
              { href: "/timer", label: ko ? "온라인 타이머" : "Online Timer" }
            ].map(({ href, label }) => (
              <a key={href} href={href} className="text-[11px] font-medium text-slate-400 hover:text-blue-600">{label}</a>
            ))}
          </nav>
          <InfoPageNav active={infoPage} onChange={setInfoPage} />
        </footer>
      </main>
    </div>
  );
}

export default App;

