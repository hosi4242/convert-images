import { lazy, Suspense, useCallback, useState } from "react";
import UploadBox from "@/components/UploadBox";
import { useI18n } from "@/i18n/I18nContext";
import { createPreviewUrl, isHeicFile, isSupportedImage } from "@/utils/imageConverter";
import type { UploadedImage } from "@/types";

const ImageResizer = lazy(() => import("@/components/ImageResizer"));
const MAX_FILE_SIZE = 50 * 1024 * 1024;

export default function SEOImageResizer() {
  const { t, language } = useI18n();
  const [uploadedImage, setUploadedImage] = useState<UploadedImage | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = useCallback(async (file: File) => {
    setError(null);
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
        setUploadedImage((previous) => {
          if (previous) URL.revokeObjectURL(previous.previewUrl);
          return {
            file,
            previewUrl,
            width: img.naturalWidth,
            height: img.naturalHeight,
            size: file.size,
          };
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

  const handleReset = useCallback(() => {
    setUploadedImage((previous) => {
      if (previous) URL.revokeObjectURL(previous.previewUrl);
      return null;
    });
    setError(null);
  }, []);

  return (
    <section className="mb-8 rounded-2xl border border-blue-100 bg-blue-50/40 p-4 sm:p-6">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-slate-800">
          {language === "ko" ? "이미지 크기 조절 도구" : "Image Resizer"}
        </h2>
        <p className="mt-1 text-sm leading-6 text-slate-600">
          {language === "ko"
            ? "이미지를 업로드하고 원하는 가로·세로 픽셀을 설정하세요. 비율 잠금으로 원본 비율을 유지할 수 있습니다."
            : "Upload an image and set the desired width and height in pixels. Lock the aspect ratio to preserve the original proportions."}
        </p>
      </div>
      <UploadBox onFileSelect={handleFileSelect} uploadedImage={uploadedImage} />
      {error && (
        <p role="alert" className="mt-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}
      {uploadedImage && (
        <div className="mt-5">
          <Suspense fallback={<p className="py-4 text-center text-sm text-slate-500">{language === "ko" ? "도구를 불러오는 중..." : "Loading tool..."}</p>}>
            <ImageResizer uploadedImage={uploadedImage} onReset={handleReset} />
          </Suspense>
        </div>
      )}
    </section>
  );
}
