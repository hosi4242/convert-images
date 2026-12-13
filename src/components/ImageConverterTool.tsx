import { useCallback, useEffect, useState } from "react";
import { AlertCircle, ShieldCheck } from "lucide-react";
import UploadBox from "@/components/UploadBox";
import ConversionSettings from "@/components/ConversionSettings";
import ResultComparison from "@/components/ResultComparison";
import { useI18n } from "@/i18n/I18nContext";
import {
  convertImage,
  createPreviewUrl,
  isHeicFile,
  isSupportedImage,
  type ConversionResult,
  type ImageFormat,
} from "@/utils/imageConverter";
import type { UploadedImage } from "@/types";

const MAX_FILE_SIZE = 50 * 1024 * 1024;
const CONVERSION_QUALITY = 0.9;

export default function ImageConverterTool() {
  const { t, language } = useI18n();
  const ko = language === "ko";
  const [uploadedImage, setUploadedImage] = useState<UploadedImage | null>(null);
  const [format, setFormat] = useState<ImageFormat>("webp");
  const [isConverting, setIsConverting] = useState(false);
  const [result, setResult] = useState<ConversionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (uploadedImage) URL.revokeObjectURL(uploadedImage.previewUrl);
    };
  }, [uploadedImage]);

  const handleFileSelect = useCallback(async (file: File) => {
    setError(null);
    setResult(null);

    if (!isSupportedImage(file)) {
      setError(t.errorUnsupportedFormat);
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setError(t.errorFileTooLarge);
      return;
    }

    try {
      const previewUrl = await createPreviewUrl(file);
      const img = new Image();
      img.onload = () => {
        setUploadedImage({
          file,
          previewUrl,
          width: img.naturalWidth,
          height: img.naturalHeight,
          size: file.size,
        });
      };
      img.onerror = () => {
        URL.revokeObjectURL(previewUrl);
        setError(t.errorImageLoadFailed);
      };
      img.src = previewUrl;
    } catch {
      setError(isHeicFile(file) ? t.errorHeicLoadFailed : t.errorImageLoadFailed);
    }
  }, [t]);

  const handleConvert = useCallback(async () => {
    if (!uploadedImage) return;
    setIsConverting(true);
    setError(null);
    try {
      setResult(await convertImage(uploadedImage.file, format, CONVERSION_QUALITY));
    } catch {
      setError(format === "avif" ? t.errorAvifNotSupported : t.errorConversionFailed);
    } finally {
      setIsConverting(false);
    }
  }, [uploadedImage, format, t]);

  const resetImage = useCallback(() => {
    setUploadedImage(null);
    setResult(null);
    setError(null);
  }, []);

  return (
    <section aria-label={ko ? "이미지 변환 도구" : "Image conversion tool"} className="space-y-4">
      <div className="flex items-start gap-2 rounded-xl border border-blue-100 bg-blue-50/70 px-4 py-3">
        <ShieldCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-600" />
        <p className="text-sm leading-6 text-blue-700">
          {ko
            ? "이미지 파일은 브라우저에서 처리하며 변환을 위해 외부 서버에 업로드하지 않습니다. 최대 파일 크기는 50MB입니다."
            : "Images are processed in your browser and are not uploaded to an external server for conversion. The maximum file size is 50 MB."}
        </p>
      </div>

      {error && (
        <div role="alert" className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-3">
          <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-600" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      <UploadBox onFileSelect={handleFileSelect} uploadedImage={uploadedImage} />

      {uploadedImage && (
        result ? (
          <ResultComparison
            originalFile={uploadedImage.file}
            originalPreviewUrl={uploadedImage.previewUrl}
            originalWidth={uploadedImage.width}
            originalHeight={uploadedImage.height}
            result={result}
            onDownload={() => undefined}
            onReset={resetImage}
          />
        ) : (
          <ConversionSettings
            format={format}
            onFormatChange={setFormat}
            onConvert={handleConvert}
            isConverting={isConverting}
          />
        )
      )}
    </section>
  );
}
