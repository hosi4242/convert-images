import { lazy, Suspense, useCallback, useState } from "react";
import UploadBox from "@/components/UploadBox";
import { useI18n } from "@/i18n/I18nContext";
import { createPreviewUrl, isHeicFile, isSupportedImage } from "@/utils/imageConverter";
import type { UploadedImage } from "@/types";

const ImageCompressor = lazy(() => import("@/components/ImageCompressor"));
const MAX_FILE_SIZE = 50 * 1024 * 1024;

export default function SEOImageCompressor() {
  const { t } = useI18n();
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
          {t.compressionTitle}
        </h2>
        <p className="mt-1 text-sm leading-6 text-slate-600">
          {t.compressionDescription}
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
          <Suspense fallback={<p className="py-4 text-center text-sm text-slate-500">{t.compressionCompressing}</p>}>
            <ImageCompressor uploadedImage={uploadedImage} onReset={handleReset} />
          </Suspense>
        </div>
      )}
    </section>
  );
}
