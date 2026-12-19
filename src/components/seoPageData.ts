import { Calculator, FileText, Image as ImageIcon, Mail, QrCode, Ruler, Clock, ShieldCheck, Type } from "lucide-react";
import type { Language } from "@/i18n/languages";

export type PageKey =
  | "image-converter" | "image-compressor" | "image-resizer" | "image-size-compare" | "image-dpi-calculator" | "image-editor" | "batch-converter"
  | "qr-code" | "calculator" | "loan-calculator" | "installment-calculator" | "unit-converter" | "time-calculator"
  | "text-tools" | "text-cleaner" | "pdf-tools" | "about" | "privacy" | "terms" | "contact";

export type Lang = Language;
type PageData = {
  title: string; description: string; heading: string; intro: string;
  icon: typeof ImageIcon;
  sections: Array<[string, string]>;
};

export const pages: Record<PageKey, Partial<Record<Lang, PageData>>> = {
  "image-converter": {
    ko:{title:"이미지 변환 무료 도구 | JPG PNG WebP AVIF",description:"JPG, PNG, WebP, HEIC/HEIF 이미지를 JPG, PNG, WebP, AVIF 형식으로 변환하세요. 별도 설치 없이 브라우저에서 작업하고, 지원되는 변환 과정에서는 이미지 파일을 외부 서버에 업로드하지 않습니다.",heading:"이미지 변환",intro:"JPG, PNG, WebP, HEIC/HEIF 이미지를 JPG, PNG, WebP, AVIF 형식으로 변환할 수 있습니다. 별도 프로그램 설치 없이 브라우저에서 사용할 수 있으며 지원되는 변환 과정은 브라우저에서 처리됩니다.",icon:ImageIcon,sections:[["어떤 경우에 사용하나요?","웹사이트에 올릴 이미지 형식을 바꾸거나 특정 프로그램에서 필요한 형식으로 변환할 때 사용할 수 있습니다."],["사용 방법","이 페이지의 변환 도구에서 이미지 파일을 선택하거나 끌어다 놓으세요. 원하는 출력 형식을 고른 뒤 변환을 실행하고, 원본과 결과의 크기·용량을 비교한 다음 다운로드하세요."],["지원 형식과 주의사항","입력은 JPG/JPEG, PNG, WebP, HEIC/HEIF를 지원하며 출력은 JPG, PNG, WebP, AVIF를 지원합니다. 투명 배경이나 압축 방식이 다른 형식은 변환 후 결과를 확인하세요."],["파일 처리","이미지 변환은 브라우저에서 처리하도록 설계되어 있으며 변환을 위해 이미지 파일을 외부 서버에 업로드하지 않습니다."],["형식 선택 예시","사진을 웹페이지에 올릴 때는 WebP나 AVIF를 먼저 고려하고, 투명한 로고·아이콘은 PNG 또는 투명도를 지원하는 WebP를 선택하세요. 여러 서비스에 제출해야 한다면 해당 서비스가 요구하는 확장자와 최대 파일 크기를 먼저 확인하는 것이 안전합니다."],["변환 후 확인","변환된 파일을 다시 열어 색상, 투명 배경, 방향이 유지됐는지 확인하세요. 특히 HEIC·HEIF 사진은 기기별 색상 프로파일이나 메타데이터 처리 차이가 있을 수 있으므로 원본과 결과를 함께 보관하는 것이 좋습니다."]]},
    en:{title:"Free Image Converter | JPG PNG WebP AVIF",description:"Convert JPG, PNG, WebP, and HEIC/HEIF images to JPG, PNG, WebP, or AVIF in your browser.",heading:"Image Converter",intro:"Convert JPG, PNG, WebP, and HEIC/HEIF images to JPG, PNG, WebP, or AVIF without installing software. Supported conversion is designed to run locally in the browser.",icon:ImageIcon,sections:[["When to use it","Use it when you need a different image format for a website, document, or application."],["How to use it","Select or drag an image into the converter on this page. Choose an output format, run the conversion, compare the dimensions and file sizes of the original and result, then download the converted file."],["Supported formats and notes","Supported inputs are JPG/JPEG, PNG, WebP, and HEIC/HEIF. Supported outputs are JPG, PNG, WebP, and AVIF. Check transparency and image quality after conversion when they matter."],["File processing","Image conversion is designed to run in your browser. Image files are not uploaded to an external server for conversion."]]}
  },
  "image-compressor": {
    ko:{title:"이미지 용량 줄이기 무료 도구 | 온라인 이미지 압축",description:"JPG, PNG, WebP와 지원되는 HEIC·HEIF 사진의 용량을 브라우저에서 줄여 보세요. 압축 품질을 선택해 결과를 비교하고 WebP 파일로 저장할 수 있으며, 이미지 파일은 압축을 위해 외부 서버에 업로드하지 않습니다.",heading:"이미지 압축",intro:"사진이나 이미지의 가로·세로 크기는 유지하면서 파일 용량을 줄이고 싶을 때 사용할 수 있습니다.",icon:ImageIcon,sections:[["언제 사용하나요?","웹사이트, 이메일, 문서 첨부처럼 파일 크기 제한이 있는 경우 이미지 용량을 줄이면 편리합니다."],["사용 방법","이 페이지의 업로드 영역에서 JPG, PNG, WebP 또는 지원되는 HEIC·HEIF 이미지 파일을 선택하거나 끌어다 놓으세요. 90%, 70%, 50% 압축 품질 중 하나를 선택해 압축을 실행한 뒤 원본과 결과 용량을 비교하고 WebP 결과 파일을 다운로드하세요."],["화질과 용량","압축 품질은 90%, 70%, 50% 중에서 선택하며 숫자가 낮을수록 일반적으로 용량을 더 줄이는 대신 세부 묘사가 손상될 수 있습니다. 결과는 WebP 형식으로 저장됩니다. 압축 후 파일이 항상 더 작아지는 것은 아니므로 원본과 결과의 실제 용량을 비교하고 중요한 원본은 별도로 보관하세요."],["파일 처리","지원되는 이미지 처리는 브라우저에서 수행되며 변환을 위해 이미지 파일을 외부 서버에 업로드하지 않습니다."],["품질 설정을 고르는 방법","사진을 빠르게 공유하거나 웹에 게시할 목적이라면 중간 품질부터 시험하고, 글자·도표·제품 라벨처럼 경계가 선명해야 하는 이미지는 높은 품질 결과와 비교하세요. 파일 크기만 보고 선택하지 말고 실제 표시 크기에서 글자와 세부 묘사를 확인하는 것이 중요합니다."],["압축 전후 확인","원본과 압축 결과를 같은 화면 크기로 나란히 열어 작은 글자, 머리카락, 질감, 그라데이션에 깨짐이 생겼는지 확인하세요. 업로드 제한이 있는 서비스라면 결과 파일의 실제 바이트 크기도 확인해야 합니다."]]},
    en:{title:"Free Image Compressor | Reduce Image File Size",description:"Reduce image file size with a free browser-based image compression tool.",heading:"Image Compressor",intro:"Reduce the file size of photos and images while keeping their original dimensions.",icon:ImageIcon,sections:[["When to use it","Useful for websites, email attachments, and documents with file-size limits."],["How to use it","Select or drag a JPG, PNG, WebP, or supported HEIC/HEIF image into the upload area on this page. Choose 90%, 70%, or 50% compression quality, run compression, compare the original and result file sizes, and download the result as a WebP file."],["Quality and size","The available quality settings are 90%, 70%, and 50%. Lower settings generally reduce file size more but can soften fine details. The output is saved as WebP, and compression does not guarantee a smaller file every time, so compare the actual sizes and keep the original when it matters."],["File processing","Supported image processing runs in the browser and does not upload the image to an external server."]]}
  },
  "image-resizer": {
    ko:{title:"이미지 크기 조절 무료 도구 | 사진 가로 세로 변경",description:"사진과 이미지의 가로·세로 픽셀 크기를 원하는 값으로 조절하세요. 원본 비율을 유지하거나 직접 변경할 수 있으며, 지원되는 파일은 브라우저에서 처리하는 무료 온라인 도구입니다.",heading:"이미지 크기 조절",intro:"프로필 이미지, 문서, 웹사이트처럼 특정 픽셀 크기가 필요한 경우 이미지 크기를 조절할 수 있습니다.",icon:ImageIcon,sections:[["왜 크기를 조절하나요?","필요한 픽셀 크기로 줄이면 웹이나 문서에서 활용하기 편리하고 불필요하게 큰 파일을 줄이는 데 도움이 됩니다."],["사용 방법","이 페이지의 업로드 영역에서 JPG, PNG, WebP 또는 지원되는 HEIC·HEIF 이미지 파일을 선택하세요. 가로와 세로를 픽셀 단위로 입력하고, 기본으로 켜진 비율 잠금을 유지하면 한쪽 값을 바꿀 때 다른 쪽도 원본 비율에 맞춰 조정됩니다. 크기 조정을 실행한 뒤 결과의 픽셀 크기와 용량을 확인하고 다운로드하세요."],["비율 유지","사진이 찌그러지는 것을 줄이려면 특별한 목적이 없는 경우 원본 가로세로 비율을 유지하세요."],["출력 형식과 크기 제한","JPG, PNG, WebP는 업로드한 형식을 유지하며 HEIC·HEIF 이미지는 브라우저 처리 특성상 JPG로 저장됩니다. 가로와 세로는 각각 1~10,000px 범위에서 설정할 수 있습니다. 비율 잠금을 해제하면 두 값을 독립적으로 입력할 수 있지만 이미지가 늘어나거나 눌려 보일 수 있습니다."],["브라우저 처리","이미지 크기 조절은 브라우저에서 처리되도록 설계되어 있으며 파일을 크기 조절 목적으로 외부 서버에 업로드하지 않습니다."],["픽셀 크기 선택","작은 프로필 썸네일을 만들 때는 원본을 필요한 표시 크기에 맞춰 축소하되, 나중에 큰 화면이나 인쇄에 다시 쓸 가능성이 있다면 원본을 보관하세요. 확대는 새로운 세부 정보를 만들어내지 않으므로 작은 이미지를 크게 늘리면 흐릿해질 수 있습니다."],["비율과 선명도 확인","가로·세로 비율이 의도와 맞는지, 얼굴이나 주요 피사체가 잘리지 않았는지 확인하세요. 여러 크기가 필요하다면 원본에서 각각 생성하는 편이 이미 축소한 결과를 반복해서 확대·축소하는 것보다 안전합니다."]]},
    en:{title:"Free Image Resizer | Change Image Dimensions",description:"Resize photos and images by width and height with a free browser-based tool.",heading:"Image Resizer",intro:"Resize images when a specific pixel width or height is needed for profiles, documents, or websites.",icon:ImageIcon,sections:[["Why resize images?","A suitable pixel size can make images easier to use on websites and documents and can avoid unnecessarily large files."],["How to use it","Select or drag a JPG, PNG, WebP, or supported HEIC/HEIF image into the upload area on this page. Enter the target width and height in pixels. The aspect-ratio lock is on by default, so changing one dimension adjusts the other proportionally. Run the resize operation, review the resulting dimensions and file size, then download the image."],["Keep the aspect ratio","To avoid distortion, keep the original aspect ratio unless you have a specific reason not to."],["Output format and limits","JPG, PNG, and WebP keep the uploaded format. HEIC/HEIF images are saved as JPG because of browser processing limitations. Each dimension can be set from 1 to 10,000 pixels. Unlock the aspect ratio to enter width and height independently, but note that this can stretch or compress the image."],["Browser processing","Image resizing is designed to run directly in your browser; the image file is not uploaded to an external server for resizing."]]}
  },
  "image-size-compare": {
    ko:{title:"이미지 용량 비교 무료 | 두 이미지 파일 크기 비교",description:"두 이미지 파일의 형식과 용량을 비교하고 차이와 감소율을 확인하세요. 압축이나 형식 변환 전후의 파일 크기를 비교할 때 유용하며, 파일 정보는 브라우저에서 읽습니다.",heading:"이미지 용량 비교",intro:"두 이미지 파일의 용량과 형식을 한눈에 비교하고 어느 파일이 더 큰지 확인할 수 있습니다.",icon:ImageIcon,sections:[["무엇을 비교하나요?","두 이미지의 파일 크기와 형식, 용량 차이 및 이미지 1 대비 이미지 2의 변화율을 확인할 수 있습니다."],["언제 유용한가요?","이미지 압축 전후, 형식 변환 전후 또는 서로 다른 이미지 파일의 용량을 비교할 때 활용할 수 있습니다."],["사용 방법","이미지 도구에서 용량 비교를 선택하고 비교할 두 파일을 지정하면 결과가 표시됩니다."],["파일 처리","비교 기능은 브라우저에서 파일 정보를 읽어 처리하며 이미지 파일을 외부 서버에 업로드하지 않습니다."],["비교 결과 해석","예를 들어 첫 번째 파일이 800KB이고 두 번째 파일이 600KB라면 두 번째 파일은 200KB 작고 기준 파일 대비 25% 감소한 것입니다. 이 수치는 파일 용량 차이이며 화질이나 해상도가 25% 개선됐다는 뜻은 아닙니다."],["공정한 비교 방법","같은 원본 이미지에서 만든 결과끼리 비교하고, 가능하면 픽셀 크기도 동일하게 맞추세요. 형식과 해상도가 모두 다르면 용량 차이가 압축 효율 때문인지 이미지 크기 때문인지 구분하기 어렵습니다."]]},
    en:{title:"Image Size Comparison Tool | Compare Two Image Files",description:"Compare two image file sizes and formats, including the percentage change from the first image to the second.",heading:"Image Size Comparison",intro:"Compare two image files side by side to see their file sizes, formats, and size difference.",icon:ImageIcon,sections:[["What is compared?","The tool shows each file size and format, plus the absolute difference and the percentage change from Image 1 to Image 2. A negative value means Image 2 is smaller."],["When is it useful?","Use it to compare images before and after compression or format conversion, or to compare alternative files."],["How to use it","Choose Image Tools and Size Compare, then select the two image files."],["File processing","The comparison reads file information in your browser and does not upload image files to an external server."]]}
  },
  "image-dpi-calculator": {
    ko:{title:"DPI 계산기 무료 | 이미지 인쇄 크기 계산",description:"이미지의 가로·세로 픽셀과 목표 DPI를 입력해 예상 인쇄 크기를 인치와 센티미터로 계산하세요. 인쇄물의 크기를 미리 가늠하고 필요한 픽셀 수를 확인할 수 있습니다.",heading:"이미지 DPI 계산기",intro:"이미지의 가로·세로 픽셀과 DPI를 입력하면 예상 인쇄 크기를 인치와 센티미터로 확인할 수 있습니다.",icon:Ruler,sections:[["DPI란?","DPI는 인쇄에서 이미지의 픽셀 정보가 일정한 물리적 크기에 얼마나 배치되는지를 나타내는 값으로 사용됩니다."],["사용 방법","가로·세로 픽셀과 목표 DPI를 입력하면 예상 인쇄 크기가 계산됩니다."],["인쇄 전 확인","실제 출력 크기는 프린터, 용지, 여백과 출력 설정에 따라 달라질 수 있으므로 최종 인쇄 설정을 함께 확인하세요."],["계산 목적","이 도구의 결과는 인쇄 크기를 가늠하기 위한 참고값입니다. 중요한 출력물은 실제 출력 조건을 확인하세요."],["필요 픽셀 계산 예시","가로 8인치, 세로 10인치의 인쇄물을 300 DPI로 만들려면 약 2400×3000 픽셀이 필요합니다. 반대로 2400×3000 픽셀 이미지를 300 DPI로 계산하면 약 8×10인치가 됩니다."],["DPI와 PPI 구분","디지털 이미지의 픽셀 밀도를 설명할 때는 PPI라는 표현도 사용하고, 프린터의 잉크 점 배치에는 DPI가 사용됩니다. 이 계산기는 픽셀 수와 인쇄 크기 사이의 관계를 가늠하는 용도이므로 인쇄소의 최종 파일 규격도 확인하세요."]]},
    en:{title:"DPI Calculator | Estimate Image Print Size",description:"Estimate image print size from pixel dimensions and DPI with a free browser-based calculator.",heading:"Image DPI Calculator",intro:"Enter image width, height, and DPI to estimate the physical print size in inches and centimeters.",icon:Ruler,sections:[["What is DPI?","DPI is commonly used in printing to describe how image information is placed across a physical output size."],["How to use it","Enter the pixel width, pixel height, and target DPI to calculate an estimated print size."],["Before printing","Actual output size can vary with the printer, paper, margins, and print settings, so check the final settings."],["Use as an estimate","The result is a reference for estimating print dimensions. Verify important print jobs against their actual output conditions."]]}
  },

  "image-editor": {
    ko:{title:"온라인 이미지 편집기 무료 | 사진 회전 반전 자르기",description:"브라우저에서 사진을 90도 회전하고 좌우·상하 반전하거나 원하는 픽셀 영역을 잘라 저장하는 무료 이미지 편집 도구입니다.",heading:"이미지 편집기",intro:"별도 편집 프로그램을 설치하지 않고 사진의 방향을 바로잡거나 거울처럼 뒤집고, 필요한 부분만 잘라낼 수 있습니다. 미리보기에서 편집 상태를 확인한 다음 결과를 다운로드하세요.",icon:ImageIcon,sections:[["지원하는 편집 기능","이미지를 시계 방향 90도 회전하거나 반대 방향으로 돌릴 수 있습니다. 좌우 반전과 상하 반전을 각각 적용할 수 있고, 자르기 설정에서는 X·Y 시작 위치와 가로·세로 픽셀 값을 지정합니다."],["이미지 자르기","자르기 영역은 원본 이미지의 픽셀 좌표를 기준으로 지정합니다. X와 Y는 시작 위치, 가로와 세로는 잘라낼 영역의 크기입니다. 자르기 범위가 원본 이미지 밖으로 나가지 않도록 입력하세요."],["사용 방법","이 페이지의 업로드 영역에서 JPG, PNG, WebP 또는 지원되는 HEIC·HEIF 이미지를 선택하세요. 90도 회전, 좌우·상하 반전 또는 자르기 설정을 적용하고 편집 적용하기를 누르세요. 미리보기에서 결과를 확인한 다음 편집된 이미지를 별도 파일로 다운로드합니다."],["결과 확인과 원본 보관","편집을 적용하기 전에 미리보기에서 방향과 잘라낼 영역을 확인하세요. 편집 결과가 원본을 대체하지는 않지만, 중요한 사진은 원본 파일도 별도로 보관하는 것이 좋습니다."],["파일 처리","이미지 편집은 브라우저에서 처리하도록 설계되어 있으며 편집을 위해 이미지 파일을 외부 서버에 업로드하지 않습니다."],["자르기 좌표 예시","원본이 1200×800픽셀이고 가운데 영역을 가로 800, 세로 600픽셀로 남기려면 시작 좌표를 X=200, Y=100으로 설정할 수 있습니다. 이 예시는 원본 크기와 원하는 구도에 따라 달라지므로 미리보기로 확인하세요."],["편집 작업 순서","먼저 회전으로 사진 방향을 바로잡고, 필요한 경우 좌우·상하 반전을 적용한 뒤 마지막에 자르기 영역을 정하는 순서가 편리합니다. 편집 적용 전후의 미리보기를 비교하고 결과 파일을 열어 최종 구도를 확인하세요."]]},
    en:{title:"Free Online Image Editor | Rotate Flip and Crop Photos",description:"Rotate photos by 90 degrees, flip them horizontally or vertically, and crop a pixel area in your browser with this free image editor.",heading:"Image Editor",intro:"Correct a photo's orientation, mirror it, or crop the part you need without installing desktop editing software. Preview the changes before downloading the edited image.",icon:ImageIcon,sections:[["Editing tools","Rotate an image 90 degrees clockwise or in the opposite direction. Apply horizontal and vertical flips independently. Crop by entering the X and Y starting coordinates and the crop width and height in pixels."],["Cropping an image","The crop area uses pixel coordinates from the original image. X and Y define the starting point; width and height define the area to keep. Keep the crop rectangle within the original image boundaries."],["How to use it","Select or drag a JPG, PNG, WebP, or supported HEIC/HEIF image into the upload area on this page. Choose 90-degree rotation, horizontal or vertical flipping, or crop settings. Apply the edits, review the preview, and download the edited image as a separate file."],["Review and keep the original","Check the preview for orientation and crop boundaries before applying the edit. The edited download does not replace your original file, but keeping a separate original copy is still recommended for important photos."],["Output format and file processing","The edited image is saved as a separate file and does not overwrite your original. JPG, PNG, and WebP keep the uploaded format; HEIC/HEIF images are saved as JPG because of browser processing limitations. Editing is designed to run in your browser, without uploading the image to an external server for editing."]]}
  },
  "batch-converter": {
    ko:{title:"이미지 일괄 변환 무료 | 여러 사진 한 번에 변환",description:"JPG, PNG, WebP, HEIC·HEIF 이미지 최대 30개를 한 번에 JPG, PNG, WebP 또는 AVIF로 변환하는 무료 브라우저 도구입니다.",heading:"이미지 일괄 변환",intro:"여러 장의 사진을 하나씩 반복해서 변환하는 대신 최대 30개 파일을 선택해 같은 출력 형식과 품질 설정으로 처리할 수 있습니다. 파일별 변환 결과를 확인하고 필요한 이미지를 각각 다운로드하세요.",icon:ImageIcon,sections:[["한 번에 최대 30개 파일","지원되는 JPG·JPEG, PNG, WebP, HEIC·HEIF 이미지를 여러 개 선택할 수 있으며 선택 목록은 최대 30개로 제한됩니다. 지원되지 않는 형식은 변환 대상에서 제외됩니다."],["출력 형식과 품질","출력 형식은 JPG, PNG, WebP, AVIF 중에서 선택합니다. 품질 설정은 50%, 70%, 80%, 90%, 100%이며 이미지 내용과 출력 형식에 따라 실제 파일 크기와 화질은 달라집니다."],["사용 방법","메인 화면에서 이미지 도구의 일괄 변환을 선택하고 여러 이미지 파일을 추가하세요. 출력 형식과 품질을 정한 다음 일괄 변환 시작을 누릅니다. 변환이 끝나면 파일별 다운로드 버튼으로 결과를 저장할 수 있습니다."],["파일별 결과 확인","일괄 변환은 파일을 차례로 처리하며 각 파일의 성공 또는 실패 상태를 표시합니다. 실패한 파일이 있으면 해당 파일만 다시 확인하고, 다운로드한 결과가 필요한 형식과 화질인지 열어서 확인하세요."],["파일 처리","일괄 변환은 브라우저에서 순차적으로 처리하도록 설계되어 있으며 이미지 파일을 변환을 위해 외부 서버에 업로드하지 않습니다."],["일괄 작업을 나누는 기준","파일 수가 많거나 해상도가 큰 사진이 섞여 있다면 한 번에 30개를 모두 선택하기보다 용도별·형식별로 나눠 처리하세요. 브라우저 메모리와 기기 성능에 따라 처리 시간이 달라질 수 있습니다."],["다운로드 후 정리","결과 목록에서 성공 여부를 확인한 뒤 파일을 열어 화질과 확장자를 점검하세요. 원본 파일과 변환 결과를 구분할 수 있도록 별도 폴더에 저장하면 여러 번 작업할 때 혼동을 줄일 수 있습니다."]]},
    en:{title:"Free Batch Image Converter | Convert Multiple Images",description:"Convert up to 30 JPG, PNG, WebP, or HEIC/HEIF images to JPG, PNG, WebP, or AVIF in your browser.",heading:"Batch Image Converter",intro:"Instead of converting photos one at a time, select up to 30 files and process them with the same output format and quality setting. Review each file's result and download the images you need.",icon:ImageIcon,sections:[["Up to 30 images at once","Select multiple supported JPG/JPEG, PNG, WebP, or HEIC/HEIF images. The selection is limited to 30 files; unsupported formats are excluded from the conversion list."],["Output format and quality","Choose JPG, PNG, WebP, or AVIF as the output format. Quality options are 50%, 70%, 80%, 90%, and 100%. Actual file size and visual quality depend on the image content and output format."],["How to use it","Choose Image Tools and Batch Convert on the home page, then select multiple image files. Choose an output format and quality setting and start the batch conversion. When processing finishes, use each file's Download button to save its result."],["Review each file","Files are processed sequentially, and the result list shows whether each conversion succeeded or failed. Check any failed file separately and open downloaded images to verify the format and appearance."],["File processing","Batch conversion is designed to run sequentially in your browser. Image files are not uploaded to an external server for conversion."]]}
  },
  "qr-code": {
    ko:{title:"QR코드 생성 무료 도구 | URL 텍스트 Wi-Fi",description:"웹사이트 주소, 짧은 텍스트, Wi-Fi 연결 정보를 QR 코드로 만들어 저장하세요. 공유하거나 인쇄하기 전에 휴대폰으로 스캔해 코드가 올바르게 작동하는지 확인할 수 있습니다.",heading:"QR코드 생성",intro:"웹사이트 주소나 텍스트를 빠르게 공유할 때 사용할 수 있는 무료 QR코드 생성 도구입니다.",icon:QrCode,sections:[["사용할 수 있는 정보","웹사이트 주소, 간단한 텍스트, Wi-Fi 접속 정보 등 QR코드로 공유하기 적합한 정보를 입력할 수 있습니다."],["사용 방법","QR코드 메뉴에서 정보를 입력하고 생성된 QR코드를 확인한 뒤 필요한 방식으로 저장하세요."],["스캔 테스트","중요한 QR코드는 배포 전에 스마트폰으로 직접 스캔하여 정보가 정확한지 확인하세요."],["개인정보 주의","QR코드에 민감한 개인정보나 공개하면 안 되는 정보를 넣지 않는 것을 권장합니다."]]},
    en:{title:"Free QR Code Generator | URL Text Wi-Fi",description:"Create QR codes for URLs, text, and Wi-Fi information with a free online QR code generator.",heading:"QR Code Generator",intro:"Create a QR code when you need to share a website address or text quickly.",icon:QrCode,sections:[["Supported information","You can enter website URLs, short text, and suitable Wi-Fi connection information."],["How to use it","Open QR Code, enter the information, generate the code, and save it as needed."],["Scan test","For important QR codes, scan the generated code with a smartphone before publishing or printing it."],["Privacy note","Avoid putting sensitive personal information or information that should not be public into a QR code."]]}
  },
  "calculator": {
    ko:{title:"복합 계산기 무료 | 퍼센트 할인 부가세 증감률 마진",description:"퍼센트, 할인 금액, 부가세, 증감률, 판매 마진 등 일상과 업무에서 자주 쓰는 계산을 브라우저에서 간편하게 확인하는 무료 계산기입니다.",heading:"복합 계산기",intro:"퍼센트와 할인, 부가세, 증감률, 마진 등 자주 필요한 계산을 브라우저에서 확인할 수 있습니다.",icon:Calculator,sections:[["퍼센트와 증감률","전체에서 일정 비율을 계산하거나 기존 값과 새로운 값의 증가·감소 비율을 확인할 수 있습니다."],["할인과 부가세","상품 가격을 기준으로 할인 금액과 할인 후 가격, 부가세 포함·제외 금액을 계산할 수 있습니다."],["마진 계산","판매가격과 원가를 기준으로 금액과 비율을 확인할 수 있습니다. 실제 세무·회계 업무에서는 적용 기준을 별도로 확인하세요."],["결과 확인","중요한 업무나 의사결정에 사용하기 전 입력값과 적용 기준을 직접 확인하세요."]]},
    en:{title:"Free Calculator | Percent Discount VAT Margin",description:"Calculate percentages, discounts, VAT, changes, and margins with a free browser-based calculator.",heading:"Calculator",intro:"Check common everyday calculations such as percentages, discounts, VAT, percentage changes, and margins in your browser.",icon:Calculator,sections:[["Percent and change","Calculate a percentage of a total or check the increase or decrease between two values."],["Discount and VAT","Calculate discount amounts, discounted prices, and VAT-inclusive or VAT-exclusive amounts."],["Margin","Check margin amounts and percentages from selling price and cost. Confirm the applicable accounting or tax rules for real business use."],["Check important results","Verify inputs and applicable rules before using results for important work or decisions."]]}
  },
  "loan-calculator": {
    ko:{title:"대출 이자 계산기 무료 | 원리금균등 상환 계산",description:"대출 원금, 연이율, 상환 기간을 입력해 원리금균등 방식의 예상 월 상환액과 총 이자를 계산하세요. 실제 금융기관의 수수료와 금리 조건은 별도로 확인해야 합니다.",heading:"대출 이자 계산기",intro:"대출 원금과 연이율, 상환 기간을 입력해 원리금균등 방식의 예상 상환 정보를 확인할 수 있습니다.",icon:Calculator,sections:[["계산 항목","대출 원금, 연이율, 상환 기간을 기준으로 예상 월 상환액과 총 상환액, 총 이자를 확인할 수 있습니다."],["사용 방법","복합 계산기에서 대출 이자를 선택하고 금액·금리·기간을 입력하세요."],["계산의 한계","실제 금융상품은 상환 방식, 금리 조건, 수수료, 우대금리 등에 따라 결과가 달라질 수 있습니다."],["중요한 금융 결정","이 계산기는 참고용입니다. 실제 대출 계약이나 금융 의사결정 전 금융기관의 공식 조건을 확인하세요."]]},
    en:{title:"Loan Interest Calculator | Estimate Monthly Payments",description:"Estimate monthly payments and total interest from loan amount, rate, and term.",heading:"Loan Calculator",intro:"Enter the principal, annual interest rate, and term to estimate payments using an equal-payment amortization method.",icon:Calculator,sections:[["What is calculated","The tool estimates monthly payment, total payment, and total interest from the entered principal, rate, and term."],["How to use it","Open Calculator, choose Loan Interest, and enter the amount, rate, and term."],["Important limitations","Actual financial products can differ because of repayment methods, fees, rate conditions, and discounts."],["Financial decisions","This calculator is for reference. Check official terms with the relevant financial institution before making a real loan decision."]]}
  },
  "installment-calculator": {
    ko:{title:"할부 계산기 무료 | 월 할부금과 총 이자 계산",description:"할부 원금, 연이율, 개월 수를 입력해 예상 월 납입액과 총 상환액, 이자를 계산하세요. 실제 카드사·금융기관의 수수료와 무이자 조건은 별도로 확인해야 합니다.",heading:"할부 계산기",intro:"할부 금액과 금리, 할부 기간을 입력해 예상 월 납입액과 총 상환액을 확인할 수 있습니다.",icon:Calculator,sections:[["무엇을 계산하나요?","입력한 할부 원금과 연이율, 개월 수를 기준으로 예상 월 납입액과 총 상환액, 총 이자를 계산합니다."],["사용 방법","복합 계산기에서 할부를 선택하고 원금·금리·기간을 입력하세요."],["실제 할부 조건","카드사나 금융기관의 실제 할부는 수수료, 무이자 조건, 상환 방식 등에 따라 달라질 수 있습니다."],["참고용 계산","실제 결제나 금융상품 선택 전에는 해당 금융기관이 제공하는 공식 금액과 조건을 확인하세요."]]},
    en:{title:"Installment Calculator | Monthly Payment Estimate",description:"Estimate monthly installment payments and total interest from principal, rate, and term.",heading:"Installment Calculator",intro:"Enter an installment amount, interest rate, and term to estimate monthly payments and total repayment.",icon:Calculator,sections:[["What is calculated","The tool estimates monthly payment, total repayment, and total interest from the entered principal, annual rate, and number of months."],["How to use it","Open Calculator, choose Installment, and enter the principal, rate, and term."],["Actual installment terms","Real card or financial-product terms can differ because of fees, promotional rates, and repayment methods."],["Reference only","Check the official amount and terms from the relevant provider before making an actual payment or financial decision."]]}
  },
  "unit-converter": {
    ko:{title:"단위 변환기 무료 | 길이 무게 넓이 부피 온도 데이터",description:"길이, 무게, 넓이, 부피, 온도, 데이터 용량 등 자주 쓰는 단위를 빠르게 변환하세요. 값과 단위를 선택해 결과를 확인하는 무료 브라우저 기반 도구입니다.",heading:"단위 변환기",intro:"일상에서 자주 사용하는 길이·무게·넓이·부피·온도·데이터 용량 단위를 브라우저에서 변환할 수 있습니다.",icon:Ruler,sections:[["지원 단위","길이, 무게, 넓이, 부피, 온도, 데이터 용량 카테고리에서 다양한 단위를 선택할 수 있습니다."],["사용 방법","복합 계산기에서 단위 변환을 선택하고 카테고리와 입력 단위를 지정한 뒤 값을 입력하세요."],["변환 기준","일부 단위는 국제적으로 사용되는 환산 기준을 따르며, 온도는 섭씨·화씨·켈빈 간 변환을 지원합니다."],["결과 확인","계약, 거래, 제조 등 정확성이 중요한 업무에서는 해당 분야의 공식 단위 기준과 반올림 규칙을 함께 확인하세요."]]},
    en:{title:"Unit Converter | Length Weight Area Volume Temperature Data",description:"Convert length, weight, area, volume, temperature, and data units with a free browser-based unit converter.",heading:"Unit Converter",intro:"Convert commonly used length, weight, area, volume, temperature, and data units directly in your browser.",icon:Ruler,sections:[["Supported units","Choose from categories for length, weight, area, volume, temperature, and data size."],["How to use it","Open Calculator, choose Unit Converter, select a category and units, then enter a value."],["Conversion basis","Common conversion standards are used for supported units, with Celsius, Fahrenheit, and Kelvin temperature conversion."],["Check important results","For contracts, manufacturing, or other precision-sensitive work, confirm the applicable official unit standard and rounding rules."]]}
  },
  "time-calculator": {
    ko:{title:"시간 계산기 무료 | 시간 차이와 경과 시간 계산",description:"시작 시간과 종료 시간 사이의 경과 시간을 계산하고 휴식 시간을 제외한 실제 작업 시간을 확인하세요. 근무 시간, 공부 시간, 일정 간격을 계산할 때 활용할 수 있습니다.",heading:"시간 계산기",intro:"두 시간 사이의 경과 시간을 계산하고 필요한 경우 휴식 시간을 제외한 실제 시간을 확인할 수 있습니다.",icon:Clock,sections:[["무엇을 계산하나요?","시작 시간과 종료 시간을 기준으로 전체 경과 시간을 계산하고 입력한 휴식 시간을 제외한 시간을 확인할 수 있습니다."],["사용 방법","복합 계산기에서 시간을 선택하고 시작·종료 시간을 입력하세요. 필요하면 휴식 시간을 입력할 수 있습니다."],["자정 넘김","종료 시간이 시작 시간보다 이른 경우 다음 날까지 이어지는 시간으로 계산될 수 있습니다."],["업무 기록 주의","근무시간이나 급여 계산에 사용할 때는 회사 규정과 법정 기준 등 실제 적용 기준을 별도로 확인하세요."]]},
    en:{title:"Time Calculator | Calculate Elapsed Time",description:"Calculate elapsed time between start and end times, with an optional break.",heading:"Time Calculator",intro:"Calculate elapsed time between two times and optionally subtract a break to estimate net time.",icon:Clock,sections:[["What is calculated","The tool calculates elapsed time between a start and end time and can subtract a break."],["How to use it","Open Calculator, choose Time, and enter the start and end times. Add a break when needed."],["Across midnight","If the end time is earlier than the start time, the calculation can treat it as continuing into the next day."],["Work-time note","For payroll or working-hour records, confirm the applicable company rules and legal standards separately."]]}
  },
  "text-tools": {
    ko:{title:"글자 수 세기 무료 | 공백 제외 바이트 계산",description:"글자 수와 공백 제외 글자 수, 줄 수, 단어 수, UTF-8 바이트 수를 한 번에 확인하세요. 게시글 작성이나 글자 수 제한이 있는 입력란을 준비할 때 유용합니다.",heading:"텍스트 도구",intro:"블로그, 자기소개서, 문서, 게시글처럼 글자 수 제한이 있는 글의 문자와 바이트 정보를 확인할 수 있습니다.",icon:Type,sections:[["확인 정보","전체 글자 수, 공백 제외 글자 수, 줄 수, 단어 수와 UTF-8 기준 바이트 수를 확인할 수 있습니다."],["사용 방법","텍스트 도구를 선택하고 글을 입력하거나 붙여넣으면 결과가 바로 표시됩니다."],["바이트와 글자 수","한글과 영문, 숫자, 특수문자는 인코딩에 따라 필요한 바이트 수가 달라질 수 있습니다."],["개인정보 주의","민감한 개인정보가 포함된 글은 온라인 도구에 입력하기 전에 필요한 보호조치를 확인하세요."]]},
    en:{title:"Character Counter | Characters Words Lines and Bytes",description:"Count characters, non-space characters, lines, words, and UTF-8 bytes with a free text tool.",heading:"Text Tools",intro:"Check character and byte information for blog posts, applications, documents, and other text with length limits.",icon:Type,sections:[["Available counts","Check total characters, characters excluding spaces, lines, words, and UTF-8 byte size."],["How to use it","Open Text Tools and paste or type your text. Results update as you work."],["Bytes versus characters","Byte size can differ from character count because different characters can use different numbers of bytes in UTF-8."],["Privacy note","Avoid entering sensitive personal information into an online tool unless appropriate safeguards are in place."]]}
  },
  "text-cleaner": {
    ko:{title:"텍스트 정리 도구 무료 | 공백 줄 중복 문장 정리",description:"텍스트의 앞뒤 공백, 연속된 공백, 빈 줄, 중복 줄을 정리하세요. 문서나 목록을 붙여 넣어 불필요한 줄과 공백을 정돈하고 결과를 다시 복사할 수 있는 무료 도구입니다.",heading:"텍스트 정리",intro:"복사한 텍스트의 불필요한 공백과 빈 줄, 중복 줄을 빠르게 정리할 수 있습니다.",icon:Type,sections:[["정리할 수 있는 항목","줄 앞뒤 공백 제거, 연속 공백·탭 정리, 빈 줄 제거, 중복 줄 제거 기능을 제공합니다."],["사용 방법","텍스트를 붙여넣고 필요한 정리 옵션을 선택하면 정리된 결과를 확인하고 복사할 수 있습니다."],["언제 유용한가요?","웹페이지나 문서에서 복사한 목록을 정리하거나 여러 줄의 텍스트를 깔끔하게 다듬을 때 활용할 수 있습니다."],["원본 보관","중복 줄 제거 등 일부 작업은 원래의 반복을 의도적으로 삭제할 수 있으므로 중요한 텍스트는 원본을 별도로 보관하세요."]]},
    en:{title:"Text Cleaner | Remove Spaces Blank and Duplicate Lines",description:"Clean leading spaces, repeated spaces, blank lines, and duplicate lines with a free browser text tool.",heading:"Text Cleaner",intro:"Clean unnecessary spaces, blank lines, and duplicate lines from pasted text.",icon:Type,sections:[["Cleaning options","Remove leading and trailing spaces, collapse repeated spaces and tabs, remove blank lines, and remove duplicate lines."],["How to use it","Paste text, choose the cleaning options you need, then review and copy the cleaned result."],["When useful","Useful for cleaning lists copied from websites or documents and tidying multi-line text."],["Keep the original","Some operations intentionally remove repeated content, so keep the original text separately when it matters."]]}
  },
  "pdf-tools": {
    ko:{title:"PDF 도구 무료 | 이미지 PDF 변환·합치기·분할",description:"이미지를 PDF로 변환하고 PDF를 합치거나 페이지를 관리·분할하며 기본 정보를 확인할 수 있는 무료 브라우저 기반 도구입니다.",heading:"PDF 도구",intro:"JPG·PNG 이미지를 PDF로 만들고, 여러 PDF를 하나로 합치거나 페이지를 삭제·순서 변경·분할하고 PDF의 기본 정보를 확인할 수 있습니다.",icon:FileText,sections:[["이미지를 PDF로 변환","이미지 → PDF 탭에서 JPG 또는 PNG 파일을 한 장 이상 선택하세요. 여러 파일을 한 번에 선택하거나 ‘이미지 추가’로 나누어 추가할 수 있습니다. 추가한 이미지 순서대로 한 페이지씩 배치되며, 이미지 비율을 유지해 페이지 영역 안에 축소됩니다. ‘PDF 만들기’를 누르면 converted-images.pdf가 다운로드됩니다."],["PDF 합치기","PDF 합치기 탭에서 두 개 이상의 PDF를 선택하세요. 선택 목록에 표시된 순서가 병합 순서입니다. 파일을 추가한 뒤 목록을 확인하고 ‘PDF 합치기’를 누르면 merged.pdf가 다운로드됩니다. 손상되었거나 암호화된 문서는 오류가 발생할 수 있습니다."],["페이지 삭제와 순서 변경","페이지 관리 탭에서 PDF를 불러오면 페이지 번호가 표시됩니다. 삭제할 페이지는 ‘삭제 선택’을 눌러 표시하고, 순서를 바꿀 페이지는 ‘순서 선택’을 눌러 지정한 뒤 위·아래 버튼으로 이동하세요. 삭제와 순서 변경은 각각 별도의 PDF 파일로 저장되며, 모든 페이지를 삭제할 수는 없습니다."],["PDF 페이지 범위 분할","PDF 분할 탭에서 문서를 선택한 뒤 시작 페이지와 끝 페이지를 입력하세요. 입력한 시작 페이지와 끝 페이지를 모두 포함하는 새 PDF가 만들어집니다. 예를 들어 2~5를 입력하면 원본의 2, 3, 4, 5페이지가 저장됩니다."],["PDF 정보 확인","PDF 정보 확인 탭에서 파일을 선택하고 ‘정보 확인’을 누르면 문서의 전체 페이지 수와 선택한 파일의 크기를 확인할 수 있습니다. 제목, 작성자, 본문 내용이나 페이지별 미리보기는 이 기능에서 제공하지 않습니다."],["파일 처리와 주의사항","PDF와 이미지 파일은 브라우저에서 읽고 처리하며 외부 서버로 업로드하지 않습니다. 파일 크기와 문서 복잡도에 따라 처리 시간이 달라질 수 있습니다. 중요한 문서는 다운로드한 결과를 직접 열어 페이지 순서와 내용을 확인하고 원본 파일도 별도로 보관하세요."]]},
    en:{title:"Free PDF Tools | Images to PDF, Merge and Split",description:"Convert images to PDF, merge and manage PDF pages, split PDFs, and check basic PDF information in your browser.",heading:"PDF Tools",intro:"Create PDFs from JPG or PNG images, merge multiple PDFs, delete or reorder pages, split selected page ranges, and check basic PDF information.",icon:FileText,sections:[["Convert images to PDF","Open Images → PDF and select one or more JPG or PNG files. You can select several files at once or add more files in another selection. Images are placed in the PDF in the order added, one image per page, and scaled down proportionally to fit the page area. Select Create PDF to download converted-images.pdf."],["Merge PDF files","Open Merge PDFs and select at least two PDF files. The order shown in the selected-file list determines the order in the merged document. Review the list, then select Merge PDFs to download merged.pdf. Damaged or encrypted documents may fail to load."],["Delete or reorder pages","Open Page Manager and load a PDF to see its page numbers. Select “Select delete” on pages you want to remove. To change the sequence, select “Reorder” on one page and use the up/down buttons. Deletion and reordering create separate output PDFs. At least one page must remain."],["Split a page range","Open Split PDF, choose a document, and enter the start and end page numbers. Both boundary pages are included in the new PDF. For example, entering 2 to 5 saves pages 2, 3, 4, and 5 from the original document."],["Check PDF information","In PDF Info, choose a file and select Check info to see its total page count and file size. This tool does not display document title, author, text content, or page previews."],["File processing and notes","PDF and image files are read and processed in your browser; they are not uploaded to an external server. Processing time depends on file size and document complexity. Open the downloaded result to verify its pages and content, and keep a separate copy of the original."]]}
  },
  about: {
    ko:{title:"사이트 소개 | ToolMingle",description:"ToolMingle이 제공하는 무료 온라인 이미지·PDF·계산·텍스트 도구와 이용 방법을 소개합니다. 별도 설치 없이 브라우저에서 사용하는 방식과 파일 처리 원칙도 확인할 수 있습니다.",heading:"사이트 소개",intro:"ToolMingle은 이미지·QR 코드·계산·단위 변환·텍스트·PDF·타이머 작업을 별도 프로그램 설치 없이 이용할 수 있도록 만든 무료 온라인 도구 모음입니다. 각 도구의 기능과 처리 범위를 이해하고 필요한 작업을 간편하게 마칠 수 있도록 안내합니다.",icon:ShieldCheck,sections:[["제공하는 도구","이미지 변환, 압축, 크기 조절, 편집, 일괄 변환, 용량 비교와 DPI 계산을 비롯해 QR 코드 생성, 할인·비율·대출·할부 계산, 단위·시간 변환, 글자 수·바이트 계산, 텍스트 정리, PDF 병합·분할·페이지 관리, 온라인 타이머를 제공합니다."],["이용 방법","메인 화면에서 필요한 도구를 선택하고 화면의 안내에 따라 파일을 추가하거나 값을 입력하세요. 실행 전에 지원 형식과 설정을 확인하고, 처리 후에는 결과를 미리 보거나 다운로드해 내용과 품질을 확인하세요. 도구별 상세 안내에는 사용 순서, 예시와 자주 묻는 질문이 포함되어 있습니다."],["지원 형식과 결과 확인","지원하는 파일 형식, 파일 개수, 크기 제한과 출력 방식은 도구마다 다릅니다. 업로드 전에 해당 도구의 안내를 확인하고, 변환·편집된 파일은 직접 열어 결과가 의도에 맞는지 확인하세요. 중요한 원본 파일은 별도로 보관하는 것이 좋습니다."],["브라우저 중심의 파일 처리","지원되는 파일 작업은 가능한 경우 사용자의 브라우저에서 처리하도록 설계되어 있습니다. 다만 사이트 분석이나 광고 등 외부 서비스는 파일 처리와 별도로 작동할 수 있습니다. 구체적인 처리 범위는 각 도구 안내와 개인정보처리방침을 확인하세요."],["서비스 운영과 의견 보내기","서비스의 기능과 화면은 유지보수 및 개선 과정에서 변경되거나 일시적으로 이용할 수 없을 수 있습니다. 오류를 신고할 때는 사용한 도구, 발생한 상황, 기기와 브라우저 정보를 알려주시면 확인에 도움이 됩니다. 문의 방법과 개인정보 보호 안내는 문의하기 페이지에서 확인할 수 있습니다."]]},
    en:{title:"About ToolMingle | Free Browser-Based Tools",description:"Learn about ToolMingle, its online tools, how to use them, and its browser-based file-processing approach.",heading:"About ToolMingle",intro:"ToolMingle is a free collection of online tools for image, QR code, calculation, unit conversion, text, PDF, and timer tasks. It is designed to help visitors complete everyday tasks without installing separate software, with clear information about each tool's purpose and limits.",icon:ShieldCheck,sections:[["Tools available","The site offers image conversion, compression, resizing, editing, batch conversion, size comparison and DPI calculation; QR code generation; discount, percentage, loan and installment calculations; unit and time conversion; character and byte counting; text cleaning; PDF merging, splitting and page management; and an online timer."],["How to use the tools","Choose a tool from the home page and follow its on-screen instructions to add a file or enter values. Check supported formats and settings before starting. After processing, preview or download the result and confirm that it meets your needs. Individual tool guides include steps, examples and frequently asked questions."],["Supported formats and checking results","Supported file formats, file counts, size limits and output behavior vary by tool. Review the relevant guide before selecting files, then open converted or edited files to check their content and quality. Keep a separate copy of important originals."],["Browser-focused file processing","Where supported, file operations are designed to run in your browser. External services such as analytics or advertising may operate separately from file processing. Check each tool's notes and the Privacy Policy for more information."],["Service updates and feedback","Features and screens may change or become temporarily unavailable during maintenance and improvement. When reporting an issue, include the tool used, what happened, and your device and browser details. See the Contact page for ways to get in touch and privacy precautions."]]}
  },
  privacy: {
    ko:{title:"개인정보처리방침 | ToolMingle",description:"ToolMingle의 브라우저 내 파일 처리 방식과 방문 통계, 기술 정보, 광고 쿠키 및 문의 정보 처리 내용을 확인하세요. Google 광고와 외부 서비스의 개인정보 안내도 포함합니다.",heading:"개인정보처리방침",intro:"ToolMingle은 필요한 서비스 운영 정보를 관련 제공자의 정책과 적용 법령에 따라 처리합니다. 파일 도구는 지원되는 작업을 브라우저에서 처리하도록 설계되어 있으며, 분석 및 광고 서비스는 별도로 작동할 수 있습니다.",icon:ShieldCheck,sections:[["1. 파일 처리","이미지 및 PDF 도구의 지원되는 파일 작업은 사용자의 브라우저에서 처리하도록 설계되어 있으며, 해당 변환 작업을 위해 파일을 ToolMingle 서버에 업로드하거나 서버에 저장하지 않습니다. 다만 사이트 접속, 분석, 광고 및 이메일 문의는 파일 처리와 별개의 서비스이며 각각의 제공자 시스템을 이용할 수 있습니다."],["2. 방문 통계 및 기술 정보","사이트 HTML에는 Cloudflare Web Analytics beacon과 Google Tag Manager 컨테이너 코드가 포함되어 있습니다. Cloudflare Web Analytics 및 Google Tag Manager를 통해 처리되는 방문·기술 정보와 추가 태그의 동작은 각 서비스 및 GTM 컨테이너 설정에 따라 달라질 수 있습니다. GTM 내부의 모든 태그 설정이나 실제 수집 항목을 이 페이지에서 개별적으로 확정해 설명하지는 않습니다."],["3. 광고 서비스","사이트에는 Google AdSense 광고 코드가 포함되어 있습니다. 광고가 게재되는 경우 Google 및 광고 파트너는 광고 제공, 빈도 제한, 성과 측정 및 부정행위 방지를 위해 쿠키 또는 유사 기술과 IP 주소, 브라우저·기기 관련 정보를 처리할 수 있습니다. 개인 맞춤 광고의 제공 여부와 이용 가능한 선택지는 지역, 동의 상태, Google 계정 및 광고 설정과 적용 법령에 따라 달라질 수 있습니다."],["4. Google의 데이터 이용 및 쿠키","Google은 자체 정책에 따라 광고 제공·측정 및 보안 목적의 정보를 처리할 수 있습니다. Google 광고 설정에서 광고 개인 최적화와 관련된 선택지를 확인할 수 있습니다. 자세한 내용은 Google 개인정보처리방침(https://policies.google.com/privacy), Google의 파트너 사이트 데이터 이용 안내 및 광고 설정을 확인하세요."],["5. 문의 정보","이메일로 문의할 때 사용자가 자발적으로 제공한 이메일 주소와 문의 내용은 문의에 답변하고 서비스 문제를 확인하는 데 이용될 수 있습니다. 문의 내용에는 답변에 필요한 최소한의 정보만 포함해 주세요. 비밀번호, 인증 코드, 결제 정보, 주민등록번호 등 불필요한 민감 정보나 원본 파일은 보내지 마세요."],["6. 외부 서비스","Cloudflare Web Analytics, Google Tag Manager 및 Google AdSense 등 사이트에 포함된 외부 서비스에는 각 제공자의 개인정보 및 쿠키 관련 정책이 적용됩니다. 외부 서비스의 구체적인 처리 방식은 제공자 정책, 사이트 설정 및 적용 법령에 따라 달라질 수 있습니다."],["7. 지역별 광고 및 동의","유럽경제지역(EEA), 영국, 스위스 등 일부 지역에서는 광고 및 쿠키 관련 처리가 현지 법령과 Google의 동의 정책에 따라 달라질 수 있습니다. 브라우저 또는 제공자 설정에서 이용 가능한 쿠키·광고 선택지를 확인할 수 있습니다."],["8. 방침 변경","서비스 기능, 사이트에 포함된 외부 서비스 또는 관련 법령이 변경되면 이 방침을 실제 운영 상태에 맞게 업데이트할 수 있습니다. 변경된 내용은 이 페이지에 게시합니다."],["9. 문의","개인정보 및 이 방침에 관한 문의는 lucidpoverty@gmail.com으로 보내주세요."]]},
    en:{title:"Privacy Policy | ToolMingle",description:"Information about ToolMingle file processing, analytics, technical information, advertising, and contact inquiries.",heading:"Privacy Policy",intro:"ToolMingle processes information needed to operate the service in accordance with provider policies and applicable law. Supported file tools are designed to process files in the browser, while analytics and advertising services may operate separately.",icon:ShieldCheck,sections:[["1. File processing","Supported file operations in the image and PDF tools are designed to run in your browser. Files are not uploaded to or stored on ToolMingle servers for those conversion tasks. Site visits, analytics, advertising, and email inquiries are separate services and may use their respective providers' systems."],["2. Analytics and technical information","The site HTML includes a Cloudflare Web Analytics beacon and a Google Tag Manager container. Visit and technical information processed through Cloudflare Web Analytics or Google Tag Manager, and the behavior of additional tags, may depend on each service and the GTM container configuration. This page does not claim to enumerate or verify every tag or data item configured inside GTM."],["3. Advertising","Google AdSense code is included on this site. If ads are served, Google and its advertising partners may process cookies or similar technologies and information such as IP addresses or browser and device details for ad delivery, frequency capping, performance measurement, and fraud prevention. Personalized advertising and available choices may depend on location, consent status, Google account and ad settings, and applicable law."],["4. Google data and cookies","Google may process information for advertising, measurement, and security under its own policies. You can review choices related to ad personalization in Google Ads Settings. For details, see Google's Privacy Policy (https://policies.google.com/privacy), its information about data use on partner sites, and Google Ads Settings."],["5. Contact information","If you contact us by email, the email address and message you choose to provide may be used to respond to your inquiry and investigate service issues. Include only information needed to answer your request. Do not send passwords, verification codes, payment details, national identification numbers, other unnecessary sensitive information, or original files."],["6. External services","External services included on the site, including Cloudflare Web Analytics, Google Tag Manager, and Google AdSense, are subject to their providers' privacy and cookie policies. Their specific processing may depend on provider policies, site settings, and applicable law."],["7. Regional advertising and consent","For visitors in regions such as the European Economic Area (EEA), the United Kingdom, and Switzerland, advertising and cookie-related processing may vary according to local law and Google's consent policies. Check your browser or provider settings for available cookie and advertising choices."],["8. Changes to this policy","This policy may be updated if service features, external services used on the site, or applicable laws change. Updates will be published on this page."],["9. Contact","For questions about privacy or this policy, email lucidpoverty@gmail.com."]]}
  },
  terms: {
    ko:{title:"이용약관 | ToolMingle",description:"ToolMingle의 무료 웹 도구 이용 조건과 사용자 책임, 파일 처리, 계산 결과의 한계를 안내합니다. 서비스를 사용하기 전에 지원 기능과 주의사항을 확인하세요.",heading:"이용약관",intro:"ToolMingle은 일상적인 파일·텍스트·계산 작업을 돕는 무료 웹 도구를 제공합니다. 서비스를 이용하기 전에 아래의 이용 조건과 결과 확인 사항을 읽어주세요.",icon:FileText,sections:[["서비스 이용","사용자는 관련 법령과 일반적인 웹 이용 규칙을 준수하여 서비스를 이용해야 합니다. 서비스의 정상적인 운영을 방해하거나 타인의 권리를 침해하는 방식으로 이용해서는 안 됩니다."],["계산·변환 결과 확인","계산, 단위 변환 및 파일 변환 결과는 입력값과 도구에 적용된 계산 방식에 따른 참고 정보입니다. 입력값, 반올림, 형식 차이, 브라우저 환경 등에 따라 결과가 달라질 수 있으므로 중요한 용도에 사용하기 전에 결과를 직접 확인하세요."],["금융·세무·법률 등 중요한 결정","대출·할부·할인·부가세 및 기타 계산 결과는 실제 금융기관의 견적이나 승인, 세무 신고 결과 또는 법률 자문을 대신하지 않습니다. 금리, 수수료, 계약 조건, 세법 및 관련 규정은 상황과 시점에 따라 달라질 수 있습니다. 금융·세무·법률 또는 건강·안전과 관련된 중요한 결정을 내리기 전에는 해당 기관의 최신 공식 자료나 자격을 갖춘 전문가를 통해 확인하세요."],["파일과 이용자 권리","사용자는 자신이 선택하거나 입력하는 파일 및 정보에 대해 적법한 권한을 보유해야 하며, 타인의 저작권·개인정보·기타 권리를 침해해서는 안 됩니다. 민감한 정보가 포함된 파일을 처리하기 전에는 파일 내용과 사용 환경을 확인하세요."],["파일 보관과 결과 확인","브라우저에서 처리되는 파일 작업이라도 사용자는 원본을 별도로 보관하고 다운로드한 결과를 직접 열어 확인하는 것이 좋습니다. 중요한 자료는 단일 온라인 도구의 결과에만 의존하지 마세요."],["서비스 변경 및 이용 가능성","서비스 기능과 화면은 유지보수, 보안 및 개선을 위해 변경되거나 일시적으로 중단될 수 있습니다. 모든 기기·브라우저·파일에서 동일한 결과나 중단 없는 이용을 보장하지 않습니다."],["면책 및 문의","서비스는 가능한 범위에서 유용하고 정확한 기능을 제공하도록 운영하지만 모든 오류가 없거나 특정 목적에 적합함을 보장하지 않습니다. 서비스 관련 문의는 lucidpoverty@gmail.com으로 보내주세요."]]},
    en:{title:"Terms of Use | ToolMingle",description:"Terms for using ToolMingle, limitations of calculation results, and user responsibilities.",heading:"Terms of Use",intro:"ToolMingle provides free web tools for everyday file, text, and calculation tasks. Please read these terms and result-checking notes before using the service.",icon:FileText,sections:[["Use of the service","Use the service in compliance with applicable laws and ordinary web-use rules. Do not use it in a way that disrupts normal operation or infringes another person's rights."],["Checking calculations and conversions","Calculations, unit conversions, and file-conversion results are reference information based on the values entered and the methods implemented in each tool. Results may vary because of input values, rounding, format differences, or browser environments. Review outputs before relying on them for an important purpose."],["Important financial, tax, and legal decisions","Loan, installment, discount, VAT, and other calculations are not a quote or approval from a financial institution, a tax filing result, or legal advice. Interest rates, fees, contract terms, tax rules, and regulations may vary by situation and over time. Before making important financial, tax, legal, health, or safety decisions, check current official information or consult a qualified professional."],["Files and user rights","You must have the legal right to use files and information you select or enter. Do not infringe another person's copyright, privacy, or other rights. Review files and your environment before processing material that contains sensitive information."],["File retention and checking results","Even when a file operation is designed to run in your browser, keep a separate copy of the original and open downloaded results to verify them. Do not rely solely on the output of a single online tool for important records."],["Service changes and availability","Features and screens may change or become temporarily unavailable for maintenance, security, or improvement. Identical results across all devices, browsers, and files, or uninterrupted availability, are not guaranteed."],["Disclaimer and contact","The service is maintained to provide useful and accurate functionality where practical, but it is not guaranteed to be error-free or suitable for every particular purpose. For service inquiries, email lucidpoverty@gmail.com."]]}
  },
  contact: {
    ko:{title:"문의하기 | ToolMingle",description:"ToolMingle의 도구 오류 신고, 기능 제안, 개인정보 관련 문의 방법을 확인하세요. 문의 이메일과 함께 문제를 재현하는 데 필요한 정보를 안내합니다.",heading:"문의하기",intro:"도구 사용 중 오류를 발견했거나 기능 개선 의견이 있다면 이메일로 알려주세요. 문제를 재현하고 확인할 수 있도록 아래 정보를 함께 보내주시면 도움이 됩니다.",icon:Mail,sections:[["문의 이메일","lucidpoverty@gmail.com"],["문의 방법","이메일 주소를 누르면 메일 작성 화면이 열립니다. 문의 제목에 문제가 발생한 도구 이름을 적어주세요."],["오류 신고에 도움이 되는 정보","사용한 도구와 작업 단계, 입력한 설정, 기대한 결과와 실제로 나타난 현상, 오류 문구, 사용 기기·운영체제·브라우저 정보를 알려주세요. 가능하면 개인정보가 포함되지 않은 화면 캡처와 오류가 발생한 대략적인 시점도 함께 보내주세요."],["개인정보 및 파일 보호","문의에 필요하지 않은 주민등록번호, 주소, 비밀번호, 일회용 인증 코드, 계정 로그인 정보, 결제·금융 정보 등 민감한 개인정보를 보내지 마세요. 이미지나 PDF 등 원본 파일도 첨부하지 말고, 문제가 재현되는 데 필요한 설명이나 민감 정보를 가린 화면 캡처를 이용해 주세요."],["답변 및 서비스 개선","보내주신 문의 정보는 답변과 문제 확인에 필요한 범위에서 참고할 수 있습니다. 오류를 확인한 뒤에는 브라우저를 새로고침하거나 최신 버전에서 다시 시도해 보시고, 문제가 계속되면 이전 시도와 달라진 점을 알려주세요."]]},
    en:{title:"Contact ToolMingle | Report an Issue or Suggest an Improvement",description:"How to contact ToolMingle about bugs, feature suggestions, and privacy precautions.",heading:"Contact",intro:"If you find a problem or have an idea for improving a tool, please email us. The details below can help us understand and reproduce the issue.",icon:Mail,sections:[["Email","lucidpoverty@gmail.com"],["How to contact","Select the email address to open a new message. Include the name of the tool in your subject line."],["Helpful details for bug reports","Tell us which tool you used, the steps you took, the settings entered, what you expected, what actually happened, any error message, and your device, operating system, and browser. If possible, include a screenshot with personal information removed and an approximate time when the issue occurred."],["Protect your personal information and files","Do not send unnecessary sensitive information such as national ID numbers, home addresses, passwords, one-time verification codes, account login details, or payment and financial information. Do not attach original image or PDF files. Instead, describe how to reproduce the issue or send a screenshot with sensitive details concealed."],["Replies and service improvements","Information in your inquiry may be used as needed to respond and investigate the issue. After reporting a problem, you can refresh the browser and try again with the latest version. If it continues, tell us what changed between attempts."]]}
  }
};

type QAItem = { q: string; a: string };

export const usageExamples: Partial<Record<PageKey, Partial<Record<Lang, string[]>>>> = {
  "image-converter": { ko:["PNG 이미지를 WebP로 바꿔 웹사이트에 사용할 수 있습니다.","HEIC 사진을 JPG로 변환해 일반 문서나 프로그램에서 활용할 수 있습니다.","투명 배경이 필요한 로고는 PNG 또는 WebP로 저장하고, JPEG 결과와 배경 차이를 확인할 수 있습니다."], en:["Convert a PNG image to WebP for use on a website.","Convert a HEIC photo to JPG for wider compatibility with documents and apps.","Save a logo as PNG or transparent WebP when you need a transparent background, then compare it with a JPEG export."] },
  "image-compressor": { ko:["이메일 첨부나 웹 업로드 전에 이미지 파일 용량을 줄일 수 있습니다.","사진의 픽셀 크기는 유지하면서 파일 크기를 줄이는 데 활용할 수 있습니다.","제품 사진처럼 작은 글자와 경계가 중요한 이미지라면 70%와 90% 결과를 실제 크기로 비교해 선택할 수 있습니다."], en:["Reduce an image before attaching it to an email or uploading it to a website.","Reduce file size while keeping the image dimensions unchanged.","For a product photo with small labels, compare 70% and 90% quality at the actual display size before choosing."] },
  "image-resizer": { ko:["프로필 사진을 필요한 픽셀 크기에 맞춰 조절할 수 있습니다.","웹사이트에 올릴 큰 사진의 가로·세로 크기를 줄일 수 있습니다.","원본이 2400×1600px일 때 가로를 1200px로 줄이면 비율을 유지한 세로는 800px가 됩니다."], en:["Resize a profile photo to the required pixel dimensions.","Reduce a large photo to a suitable width and height for a website.","If the source is 2400×1600 pixels, resizing it to 1200 pixels wide gives an 800-pixel height with the aspect ratio locked."] },
  "image-size-compare": { ko:["압축 전후 두 이미지의 파일 용량을 비교할 수 있습니다.","JPG와 WebP처럼 형식이 다른 이미지의 용량을 비교할 수 있습니다.","같은 원본에서 만든 두 결과를 비교해 형식 변경 후 파일 크기가 실제로 줄었는지 확인할 수 있습니다."], en:["Compare an image before and after compression.","Compare the file sizes of different formats such as JPG and WebP.","Compare two exports made from the same source to see whether changing the format actually reduced the file size."] },
  "image-dpi-calculator": { ko:["300 DPI 이미지의 예상 인쇄 크기를 픽셀 기준으로 확인할 수 있습니다.","인쇄용 이미지의 픽셀 크기를 기준으로 실제 출력 크기를 가늠할 수 있습니다.","2400×3000px 파일을 300 DPI로 계산해 약 8×10인치 인쇄가 가능한지 확인할 수 있습니다."], en:["Estimate the print size of a 300 DPI image from its pixel dimensions.","Estimate physical output size from the pixel dimensions of a print image.","Check whether a 2400×3000-pixel image is suitable for an approximately 8×10-inch print at 300 DPI."] },
  "image-editor": { ko:["사진을 시계 방향으로 90도 돌리고 좌우 반전해 방향을 바로잡을 수 있습니다.","원본 사진에서 필요한 영역의 X·Y 위치와 가로·세로 픽셀을 지정해 잘라낼 수 있습니다.","1200×800px 사진에서 X=200, Y=100, 너비 800px, 높이 600px 영역을 잘라낼 수 있습니다."], en:["Rotate a sideways photo by 90 degrees and flip it horizontally to correct its orientation.","Crop a photo by specifying the X/Y starting point and the width and height in pixels.","For a 1200×800-pixel source, select X=200, Y=100, width 800, and height 600 to define an example crop area."] },
  "batch-converter": { ko:["여행 사진 20장을 WebP 형식과 80% 품질로 한 번에 변환할 수 있습니다.","여러 제품 사진을 JPG로 통일해 문서나 쇼핑몰에 사용할 수 있습니다.","고해상도 사진이 많은 작업은 파일을 10~15개씩 나눠 변환해 브라우저 처리 상태를 확인할 수 있습니다."], en:["Convert 20 travel photos to WebP at 80% quality in one batch.","Convert a set of product photos to JPG for use in documents or an online store.","For a large collection of high-resolution photos, process smaller groups of 10–15 files and review the browser's progress between batches."] },
  "qr-code": { ko:["웹사이트 주소를 QR코드로 만들어 명함이나 안내문에 넣을 수 있습니다.","Wi-Fi 접속 정보를 QR코드로 만들어 방문객이 쉽게 접속하도록 할 수 있습니다."], en:["Turn a website URL into a QR code for a card or notice.","Create a QR code for Wi-Fi information so visitors can connect easily."] },
  "calculator": { ko:["상품 가격에 할인율을 적용한 최종 금액을 계산할 수 있습니다.","판매가와 원가를 입력해 마진 금액과 비율을 확인할 수 있습니다."], en:["Calculate the final price after applying a discount rate.","Enter selling price and cost to check margin amount and percentage."] },
  "loan-calculator": { ko:["대출 원금과 금리, 기간을 입력해 예상 월 상환액을 확인할 수 있습니다.","여러 대출 조건을 비교할 때 예상 총 이자와 상환액을 참고할 수 있습니다."], en:["Enter loan principal, rate, and term to estimate the monthly payment.","Use estimated total interest and repayment when comparing loan scenarios."] },
  "installment-calculator": { ko:["할부 원금과 기간을 입력해 예상 월 납입액을 확인할 수 있습니다.","금리 조건이 다른 할부 시나리오의 예상 총 이자를 비교할 수 있습니다."], en:["Enter principal and term to estimate the monthly installment.","Compare estimated total interest across different installment scenarios."] },
  "unit-converter": { ko:["센티미터를 인치로 변환해 해외 제품 규격을 확인할 수 있습니다.","KB, MB, GB 등 데이터 용량 단위를 서로 변환할 수 있습니다."], en:["Convert centimeters to inches when checking international product dimensions.","Convert data sizes such as KB, MB, and GB between units."] },
  "time-calculator": { ko:["두 시각 사이의 시간을 계산해 작업 소요 시간을 확인할 수 있습니다.","시간과 분을 더하거나 빼서 일정 계산에 활용할 수 있습니다."], en:["Calculate the time between two points to check a task duration.","Add or subtract hours and minutes when planning a schedule."] },
  "text-tools": { ko:["작성한 글의 글자 수와 UTF-8 바이트 수를 빠르게 확인할 수 있습니다.","입력 글의 길이가 제한된 게시물이나 문서에 맞는지 확인할 수 있습니다."], en:["Check character count and UTF-8 byte size of written text.","Check whether text fits a character or length limit."] },
  "text-cleaner": { ko:["복사한 글에서 불필요한 공백과 줄바꿈을 정리할 수 있습니다.","문서나 웹에서 가져온 텍스트를 붙여넣고 깔끔하게 정리할 수 있습니다."], en:["Clean unnecessary spaces and line breaks from copied text.","Paste text from a document or website and clean it up quickly."] },
  "pdf-tools": { ko:["여러 이미지를 하나의 PDF 파일로 묶을 수 있습니다.","PDF 페이지를 확인하고 필요한 범위의 새 PDF를 만들 수 있습니다."], en:["Combine multiple images into one PDF file.","Review PDF pages and create a new PDF from a selected range."] }
};

export const practicalGuides: Partial<Record<PageKey, Partial<Record<Lang, string>>>> = {
  "image-converter": {
    ko: "변환 전에는 필요한 파일 형식과 투명 배경 보존 여부를 먼저 확인하세요. 예를 들어 투명 배경이 있는 PNG를 JPEG로 바꾸면 흰 배경으로 합성되므로, 투명도를 유지해야 한다면 PNG나 WebP 결과를 선택하고 저장한 파일을 다시 열어 확인하세요.",
    en: "Before converting, check the required file format and whether transparency must be preserved. For example, converting a transparent PNG to JPEG composites it on white; choose PNG or WebP when transparency matters, then reopen the saved file to verify it."
  },
  "image-compressor": {
    ko: "압축 품질은 90%, 70%, 50% 중에서 선택합니다. 숫자가 낮을수록 일반적으로 용량을 더 줄이는 대신 세부 묘사가 손상될 수 있습니다. 같은 사진도 내용과 질감에 따라 결과 용량이 달라지므로, 먼저 중간 설정으로 변환한 뒤 원본과 결과의 용량·화질을 비교해 선택하세요. 압축 후 파일이 항상 더 작아지는 것은 아닙니다.",
    en: "Choose 90%, 70%, or 50% compression quality. Lower settings generally reduce file size more but can soften fine details. File size varies with image content and texture, so try the middle setting first and compare both size and appearance with the original. Compression does not guarantee a smaller file every time."
  },
  "image-resizer": {
    ko: "가로세로 비율 잠금이 기본으로 켜져 있어 한쪽 픽셀 값을 바꾸면 다른 쪽도 비율에 맞춰 조정됩니다. 예를 들어 2400×1600 이미지를 가로 1200px로 줄이면 세로는 800px가 됩니다. 비율 잠금을 풀면 사진이 늘어나 보일 수 있고, 한 변은 1~10,000px 범위로 설정할 수 있습니다.",
    en: "Aspect-ratio lock is on by default, so changing one dimension adjusts the other proportionally. For example, reducing a 2400×1600 image to 1200 pixels wide gives an 800-pixel height. Unlocking the ratio can distort the image; each dimension is limited to 1–10,000 pixels."
  },
  "image-size-compare": {
    ko: "변화율은 (이미지 1 용량 − 이미지 2 용량) ÷ 이미지 1 용량 × 100으로 계산합니다. 예를 들어 2MB와 1.5MB를 순서대로 넣으면 이미지 2가 25% 작다고 표시됩니다. 반대로 두 번째 파일이 더 크면 음수 변화율을 보여주므로, 업로드 순서를 확인해 읽으세요.",
    en: "The change is calculated as (Image 1 size − Image 2 size) ÷ Image 1 size × 100. If you select 2 MB and then 1.5 MB, the tool reports that Image 2 is 25% smaller. A larger second file produces a negative change, so check the selection order when reading the result."
  },
  "image-dpi-calculator": {
    ko: "예상 인쇄 크기는 각 픽셀 수를 DPI로 나눠 인치로 계산하고, 인치 값에 2.54를 곱해 센티미터로 바꿉니다. 예를 들어 3000×2000px를 300 DPI로 출력하면 약 10×6.67인치(25.4×16.9cm)입니다. 이는 이론상 크기이며 실제 출력은 프린터와 여백 설정에 따라 달라질 수 있습니다.",
    en: "Estimated print dimensions are calculated by dividing each pixel dimension by DPI to get inches, then multiplying inches by 2.54 for centimeters. A 3000×2000-pixel image at 300 DPI is about 10×6.67 inches (25.4×16.9 cm). This is a theoretical size; printer and margin settings can change the actual output."
  },
  "image-editor": {
    ko: "편집기는 90도 단위 회전, 좌우·상하 반전, 픽셀 좌표 기반 자르기를 지원합니다. 예를 들어 휴대폰에서 옆으로 저장된 사진을 90도 돌리거나, 사진 가장자리의 불필요한 배경을 X·Y 위치와 가로·세로 값으로 잘라낼 수 있습니다. 자르기 범위는 원본 이미지 안에 있어야 하며, 적용 전 미리보기에서 결과를 확인하세요.",
    en: "The editor supports 90-degree rotation, horizontal and vertical flips, and cropping by pixel coordinates. For example, rotate a sideways phone photo or crop unwanted background by setting the X/Y position and crop dimensions. The crop must stay within the original image; review the preview before applying the edit."
  },
  "batch-converter": {
    ko: "여러 파일에 동일한 출력 형식과 품질 설정을 적용해 최대 30개까지 순차 변환합니다. JPG·PNG·WebP·HEIC·HEIF 입력을 선택할 수 있고 JPG·PNG·WebP·AVIF로 저장할 수 있습니다. 품질은 50·70·80·90·100% 중에서 선택하며, 사진마다 질감과 색상 정보가 달라 같은 설정에서도 결과 용량은 달라집니다. 결과 목록에서 파일별 성공·실패 상태를 확인하고 필요한 파일을 각각 다운로드하세요.",
    en: "Apply one output format and quality setting to up to 30 files, processed sequentially. Supported inputs include JPG, PNG, WebP, HEIC, and HEIF; output options are JPG, PNG, WebP, and AVIF. Choose 50%, 70%, 80%, 90%, or 100% quality. Since images contain different textures and color details, the resulting file sizes will vary. Review each file's status and download the results you need."
  },
  "qr-code": {
    ko: "URL·짧은 텍스트·이메일·전화번호·Wi-Fi 접속 정보를 QR 코드에 담아 PNG로 저장할 수 있습니다. 인쇄물에 넣을 때는 실제 크기로 출력한 뒤 휴대폰 카메라로 스캔해 보세요. QR 코드는 입력한 내용을 누구나 읽을 수 있으므로 비밀번호나 공개하면 안 되는 개인정보는 넣지 마세요.",
    en: "You can encode a URL, short text, email address, phone number, or Wi-Fi access details and save the QR code as a PNG. Before using it in print, test a copy at its intended size with a phone camera. QR codes can be read by anyone, so do not encode passwords or private information."
  },
  "calculator": {
    ko: "할인 계산은 가격에서 할인액을 빼고, 할인액은 가격×할인율÷100으로 구합니다. 예를 들어 20,000원 상품에 15%를 적용하면 할인액 3,000원, 계산 결과는 17,000원입니다. 부가세와 마진 계산은 입력 기준에 따라 의미가 달라질 수 있으니 실제 세무·판매 결정에는 해당 기준을 따로 확인하세요.",
    en: "For a discount, the savings equal price × discount rate ÷ 100, and the result is price minus savings. A 15% discount on 20,000 gives savings of 3,000 and a result of 17,000. VAT and margin results depend on the inputs and applicable rules, so verify those separately for tax or business decisions."
  },
  "loan-calculator": {
    ko: "원리금균등 방식에서는 연이율을 12로 나눈 월이율과 전체 상환 개월 수를 사용해 매월 같은 금액을 추정합니다. 예를 들어 원금 1,000만원, 연 4%, 1년이면 월 상환액은 약 851,500원이며 총 이자는 약 218,000원입니다. 실제 금융기관의 수수료·금리 산정일·상환 조건은 이 계산에 포함되지 않습니다.",
    en: "For equal monthly payments, the estimate uses the annual rate divided by 12 and the total number of monthly payments. For example, 10,000,000 at 4% annually over one year is about 851,500 per month, with about 218,000 total interest. Lender fees, rate conventions, and contract terms are not included."
  },
  "installment-calculator": {
    ko: "할부 계산은 입력한 연이율을 12로 나눈 월이율과 개월 수로 월 납입액을 추정합니다. 예를 들어 100만원을 연 4%로 12개월 납부하면 월 약 85,150원, 총 이자는 약 21,800원입니다. 카드사 무이자 행사나 별도 수수료는 계산에 포함되지 않으므로 실제 청구액과 다를 수 있습니다.",
    en: "The estimate uses the entered annual rate divided by 12 and the number of months to calculate a level monthly payment. For example, 1,000,000 at 4% annually over 12 months is about 85,150 per month, with about 21,800 total interest. Promotional interest-free terms and separate fees are not included, so the billed amount can differ."
  },
  "unit-converter": {
    ko: "길이·무게·면적·부피 단위는 선택한 기준 단위로 환산한 뒤 목표 단위로 다시 바꿉니다. 예를 들어 100cm는 1m이고, 온도는 단순 배율이 아니라 섭씨·화씨·켈빈 변환식을 적용합니다. 데이터 용량은 이 도구에서 KB와 상위 단위 사이에 1024 기준을 사용하므로, 1000 기준 표기와 비교할 때 기준 차이를 확인하세요.",
    en: "Length, weight, area, and volume values are converted through a reference unit before being expressed in the target unit. For example, 100 cm is 1 m; temperature uses the Celsius/Fahrenheit/Kelvin formulas rather than a simple scale factor. This tool uses 1024-based steps for KB and larger data units, so check the convention when comparing values that use 1000-based units."
  },
  "time-calculator": {
    ko: "종료 시각이 시작 시각보다 이르면 다음 날로 간주해 자정을 넘는 시간도 계산합니다. 예를 들어 22:30부터 다음 날 01:00까지는 2시간 30분이고, 휴식 30분을 입력하면 실제 시간은 2시간입니다. 날짜가 여러 번 바뀌는 장시간 근무 기록을 계산하는 도구는 아닙니다.",
    en: "If the end time is earlier than the start time, it is treated as the next day. For example, 22:30 to 01:00 is 2 hours 30 minutes; entering a 30-minute break leaves 2 hours. This is not designed for durations spanning multiple days."
  },
  "text-tools": {
    ko: "바이트 수는 입력 문자열을 UTF-8로 인코딩했을 때의 바이트 길이입니다. 예를 들어 한글 ‘가’는 UTF-8에서 3바이트이고, ‘가나’는 글자 2개·6바이트입니다. 이 값은 문자 인코딩에 따라 달라질 수 있어 특정 서비스의 글자 제한과 완전히 같다고 보장하지 않습니다.",
    en: "Byte size is the length of the input after UTF-8 encoding. For example, the Korean syllable “가” uses 3 UTF-8 bytes, and “가나” has 2 characters and 6 bytes. Other services may count characters or bytes differently, so this may not exactly match their limits."
  },
  "text-cleaner": {
    ko: "각 줄 앞뒤 공백 제거는 기본으로 적용되고, 연속 공백 줄이기·빈 줄 제거·중복 줄 제거는 필요한 항목만 선택할 수 있습니다. 예를 들어 ‘apple’이 여러 줄에 반복된 문서에서 중복 줄과 빈 줄 제거를 켜면 첫 번째 ‘apple’은 남고 뒤의 같은 줄은 제거됩니다. 복사 결과를 저장하기 전에 문단과 목록의 줄바꿈이 의도대로 남았는지 확인하세요.",
    en: "Trimming spaces at the start and end of each line is on by default; collapsing repeated spaces, removing blank lines, and removing duplicate lines are optional. For repeated “apple” lines, enabling duplicate and blank-line removal keeps the first “apple” and removes later identical lines. Check paragraph and list breaks before saving the cleaned text."
  },
  "pdf-tools": {
    ko: "PDF 도구는 JPG·PNG 이미지 변환, 여러 PDF 병합, 페이지 삭제·순서 변경, 페이지 범위 분할, 페이지 수·파일 크기 확인을 제공합니다. 병합 결과는 선택 목록 순서를 따르며, 분할 범위의 시작과 끝 페이지도 결과에 포함됩니다. 이미지 변환 시 이미지 비율을 유지하고 595×842포인트 범위 안에서 축소하며 확대하지 않습니다. JPEG 품질은 90%로 적용됩니다. PDF 정보 확인은 페이지 수와 파일 크기만 표시합니다. 파일은 브라우저에서 처리되며, 중요한 문서는 결과를 열어 확인하고 원본을 보관하세요.",
    en: "The PDF tools convert JPG/PNG images, merge multiple PDFs, delete or reorder pages, extract a page range, and show page count and file size. Merged files follow the order in the selected-file list, and the split range includes both its start and end pages. Images are scaled down proportionally to fit within 595×842 points, never enlarged, and embedded at 90% JPEG quality. PDF information is limited to page count and file size. Files are processed in the browser. Open important output files to verify them and keep the originals."
  }
};

export const toolEntry: Partial<Record<PageKey, string>> = {
  "image-converter": "image-converter", "image-compressor": "image-compressor",
  "image-resizer": "image-resizer", "image-size-compare": "image-size-compare",
  "image-dpi-calculator": "image-dpi-calculator", "image-editor": "image-editor", "batch-converter": "batch-converter", "qr-code": "qr-code",
  "calculator": "calculator", "loan-calculator": "loan-calculator",
  "installment-calculator": "installment-calculator", "unit-converter": "unit-converter",
  "time-calculator": "time-calculator", "text-tools": "text-tools",
  "text-cleaner": "text-cleaner", "pdf-tools": "pdf-tools"
};

export const faqItems: Partial<Record<PageKey, Partial<Record<Lang, QAItem[]>>>> = {
  "image-converter": { ko:[{q:"이미지 변환을 위해 파일을 업로드하나요?",a:"변환 처리는 브라우저에서 수행하도록 설계되어 있어 변환을 위해 이미지 파일을 외부 서버에 업로드하지 않습니다."},{q:"JPG, PNG, WebP를 서로 변환할 수 있나요?",a:"지원되는 입력 형식과 출력 형식 범위에서 서로 변환할 수 있습니다."},{q:"투명 배경을 유지하려면 어떤 형식을 선택해야 하나요?",a:"투명도가 필요하면 PNG 또는 WebP를 선택하세요. JPEG는 투명 배경을 지원하지 않으므로 변환 시 배경이 채워질 수 있습니다."},{q:"변환 후 원본 파일도 남겨야 하나요?",a:"네. 변환은 별도 결과 파일로 저장하고, 중요한 사진이나 편집 가능한 원본은 별도로 보관하는 것이 좋습니다."}], en:[{q:"Do I need to upload my image to a server?",a:"The conversion is designed to run in your browser, so the image is not uploaded to an external server for conversion."},{q:"Can I convert between JPG, PNG, and WebP?",a:"Yes, conversion is available between the supported input and output formats."},{q:"Which format should I choose to keep transparency?",a:"Choose PNG or WebP when transparency matters. JPEG does not support transparent pixels, so the background may be filled during conversion."},{q:"Should I keep the original file after conversion?",a:"Yes. Save the converted result as a separate file and keep the original for important photos or future editing."}] },
  "image-compressor": { ko:[{q:"이미지 압축하면 크기도 작아지나요?",a:"이 도구는 파일 용량을 줄이는 데 초점을 두며 이미지의 가로·세로 크기를 유지하는 방식으로 사용할 수 있습니다."},{q:"압축하면 화질이 떨어지나요?",a:"압축 정도에 따라 품질에 영향을 줄 수 있으므로 중요한 원본은 별도로 보관하는 것이 좋습니다."},{q:"압축한 파일이 항상 더 작아지나요?",a:"항상 그렇지는 않습니다. 원본 이미지의 내용과 질감에 따라 압축 결과가 원본보다 커질 수도 있으므로 파일 용량을 직접 비교하세요."},{q:"어떤 이미지에서 높은 품질 설정이 유리한가요?",a:"작은 글자, 선명한 경계, 제품 라벨, 미세한 질감이 중요한 이미지라면 높은 품질 결과도 비교해 보세요. 실제 표시 크기에서 결과를 확인하는 것이 좋습니다."}], en:[{q:"Does compression change the image dimensions?",a:"The tool focuses on reducing file size while keeping the image dimensions unchanged."},{q:"Will compression reduce image quality?",a:"Stronger compression can affect quality, so keep the original for important images."},{q:"Will the compressed file always be smaller?",a:"Not always. The result depends on image content and texture, and a converted file can occasionally be larger. Compare the resulting file size with the original."},{q:"When should I choose a higher quality setting?",a:"Compare higher quality when small text, sharp edges, product labels, or fine textures matter. Review the image at its intended display size."}] },
  "image-resizer": { ko:[{q:"이미지 비율을 유지할 수 있나요?",a:"사진이 찌그러지는 것을 줄이려면 원본 가로세로 비율을 유지하는 것이 좋습니다."},{q:"이미지 크기를 줄이면 용량도 줄어드나요?",a:"픽셀 수가 줄어들면 일반적으로 파일 용량을 줄이는 데 도움이 되지만 실제 용량은 이미지와 형식에 따라 달라집니다."},{q:"가로와 세로를 각각 원하는 값으로 설정할 수 있나요?",a:"비율 잠금을 해제하면 두 값을 따로 입력할 수 있습니다. 다만 원본 비율과 다르게 설정하면 사진이 늘어나거나 눌려 보일 수 있습니다."},{q:"작은 이미지를 크게 확대해도 선명해지나요?",a:"확대는 원본에 없는 세부 정보를 복원하지 못하므로 결과가 흐릿해질 수 있습니다. 가능한 한 필요한 크기 이상의 원본을 사용하는 것이 좋습니다."}], en:[{q:"Can I keep the original aspect ratio?",a:"Keeping the original aspect ratio helps prevent distortion."},{q:"Does resizing reduce file size?",a:"Reducing pixel dimensions often helps reduce file size, but the actual result depends on the image and format."},{q:"Can I set width and height independently?",a:"Yes. Unlock the aspect ratio to enter both dimensions separately. Note that values with a different ratio can stretch or compress the image."},{q:"Will enlarging a small image make it sharper?",a:"No. Enlarging cannot restore detail that is not present in the original, so the result may look blurry. Start with an image that is at least as large as the required output when possible."}] },
  "image-size-compare": { ko:[{q:"무엇을 비교할 수 있나요?",a:"두 이미지의 파일 크기와 형식, 용량 차이와 증감률을 비교할 수 있습니다."},{q:"두 번째 이미지가 더 크면 왜 음수로 표시되나요?",a:"변화율은 첫 번째 이미지 용량을 기준으로 두 번째 이미지의 차이를 계산합니다. 두 번째 파일이 더 크면 증가를 나타내는 음수 값으로 표시되므로 파일 선택 순서를 확인하세요."},{q:"용량이 작으면 화질도 더 나쁜가요?",a:"파일 용량만으로 화질을 판단할 수는 없습니다. 같은 해상도와 표시 크기에서 세부 묘사와 압축 흔적을 함께 비교하세요."}], en:[{q:"What can I compare?",a:"You can compare the file size, format, absolute difference, and percentage change of two images."},{q:"Why can the percentage be negative?",a:"The percentage is calculated from the first image toward the second. If the second file is larger, the result is negative, so check the order in which you selected the files."},{q:"Does a smaller file always mean lower image quality?",a:"File size alone does not determine visual quality. Compare detail and compression artifacts at the same dimensions and display size."}] },
  "image-dpi-calculator": { ko:[{q:"DPI가 높으면 인쇄 크기가 커지나요?",a:"같은 픽셀 크기라면 DPI가 높을수록 계산되는 물리적 인쇄 크기는 작아집니다."},{q:"300 DPI로 인쇄하려면 이미지 픽셀이 얼마나 필요한가요?",a:"원하는 인쇄 크기(인치)에 300을 곱해 필요한 픽셀 수를 가늠할 수 있습니다. 예를 들어 가로 8인치 출력에는 약 2400px가 필요합니다."},{q:"DPI 값을 높이면 이미지 해상도도 자동으로 늘어나나요?",a:"아닙니다. DPI를 기준으로 계산한 물리적 크기가 달라지는 것이며 원본 픽셀 수 자체가 늘어나는 것은 아닙니다."}], en:[{q:"Does a higher DPI make the print larger?",a:"For the same pixel dimensions, a higher DPI produces a smaller calculated physical print size."},{q:"How many pixels do I need for a 300 DPI print?",a:"Multiply the intended print dimension in inches by 300 to estimate the required pixels. An 8-inch-wide print needs about 2,400 pixels across."},{q:"Does increasing the DPI value increase the image resolution?",a:"No. It changes the calculated physical print size for the existing pixel dimensions; it does not add pixels to the source image."}] },
  "image-editor": { ko:[{q:"이미지를 몇 도씩 회전할 수 있나요?",a:"회전 버튼을 누를 때마다 90도씩 회전하며 반대 방향 버튼으로 되돌릴 수 있습니다."},{q:"자르기 영역은 어떻게 지정하나요?",a:"X와 Y 시작 좌표, 가로와 세로 크기를 원본 이미지의 픽셀 단위로 입력합니다. 영역은 원본 이미지 안에 있어야 합니다."},{q:"편집하면 원본 파일이 덮어써지나요?",a:"편집 결과를 별도 파일로 다운로드하며 원본 파일을 별도로 보관하는 것을 권장합니다."}], en:[{q:"How much can I rotate an image?",a:"Each rotation control changes the image by 90 degrees, and the reverse control rotates it in the opposite direction."},{q:"How do I set the crop area?",a:"Enter the X and Y starting coordinates and the crop width and height in pixels. The crop area must remain within the original image."},{q:"Will editing overwrite my original image?",a:"The edited result is downloaded as a separate file. Keeping the original image separately is recommended."}] },
  "batch-converter": { ko:[{q:"한 번에 몇 개까지 변환할 수 있나요?",a:"한 번에 최대 30개까지 지원되는 이미지 파일을 선택할 수 있습니다."},{q:"모든 파일이 같은 형식과 품질로 변환되나요?",a:"한 번 선택한 출력 형식과 품질 설정이 선택한 파일 전체에 적용됩니다. 변환 결과는 파일별로 확인하고 다운로드할 수 있습니다."},{q:"일괄 변환 중 일부 파일이 실패하면 어떻게 하나요?",a:"결과 목록에서 실패한 파일을 확인하고 해당 파일의 형식이나 손상 여부를 점검한 뒤 개별 변환을 다시 시도하세요. 모든 파일이 성공했는지 확인한 다음 결과를 저장하세요."}], en:[{q:"How many images can I convert at once?",a:"You can select up to 30 supported image files in one batch."},{q:"Does every file use the same format and quality?",a:"The selected output format and quality setting apply to the entire batch. You can review and download each file's result individually."},{q:"What should I do if some files fail during batch conversion?",a:"Check the failed items in the result list, confirm that each file is supported and not damaged, then retry those files separately. Review the status of every item before saving the results."}] },
  "qr-code": { ko:[{q:"QR코드를 만든 뒤 스마트폰으로 확인할 수 있나요?",a:"생성된 QR코드는 배포하거나 인쇄하기 전에 스마트폰으로 직접 스캔해 정보가 정확한지 확인하는 것을 권장합니다."}], en:[{q:"Should I test the QR code before sharing it?",a:"Yes. Scan it with a smartphone before publishing or printing to make sure the encoded information is correct."}] },
  "calculator": { ko:[{q:"계산 결과를 실제 금융·세무 업무에 사용해도 되나요?",a:"계산 결과는 참고용이며 실제 업무에서는 해당 거래나 제도에 적용되는 공식 기준을 함께 확인해야 합니다."}], en:[{q:"Can I use the result for financial or tax decisions?",a:"The result is for reference. Verify the official rules and conditions that apply to the actual transaction or situation."}] },
  "loan-calculator": { ko:[{q:"실제 은행 대출 금액과 같나요?",a:"아닙니다. 실제 상품은 금리 조건, 수수료, 상환 방식 등에 따라 계산 결과가 달라질 수 있습니다."}], en:[{q:"Will this match an actual bank loan?",a:"Not necessarily. Actual products can differ because of rates, fees, repayment methods, and other conditions."}] },
  "installment-calculator": { ko:[{q:"실제 카드 할부금과 정확히 같나요?",a:"아닙니다. 카드사별 수수료, 무이자 조건과 상환 방식 등에 따라 실제 금액이 달라질 수 있습니다."}], en:[{q:"Will this exactly match a card installment?",a:"No. Actual amounts can differ because of issuer fees, promotional terms, and repayment methods."}] },
  "unit-converter": { ko:[{q:"온도도 변환할 수 있나요?",a:"지원되는 단위 범위에서 섭씨, 화씨, 켈빈 등의 온도 단위를 변환할 수 있습니다."}], en:[{q:"Can I convert temperature?",a:"Yes, supported temperature units include Celsius, Fahrenheit, and Kelvin."}] },
  "time-calculator": { ko:[{q:"시간 계산 결과는 어떻게 활용하나요?",a:"작업 소요 시간, 일정 간격, 시간과 분의 덧셈·뺄셈 등을 확인하는 데 활용할 수 있습니다."}], en:[{q:"What can I use the time calculator for?",a:"It can help with task durations, time intervals, and adding or subtracting hours and minutes."}] },
  "text-tools": { ko:[{q:"한글도 글자 수와 바이트를 계산할 수 있나요?",a:"네. 입력한 텍스트의 글자 수와 UTF-8 기준 바이트 수를 확인할 수 있습니다."}], en:[{q:"Can it count Korean characters and bytes?",a:"Yes. It shows character count and UTF-8 byte size for the entered text."}] },
  "text-cleaner": { ko:[{q:"어떤 텍스트를 정리할 수 있나요?",a:"복사한 문서나 웹페이지에서 가져온 텍스트처럼 불필요한 공백이나 줄바꿈이 포함된 텍스트를 정리하는 데 사용할 수 있습니다."}], en:[{q:"What kind of text can I clean?",a:"It is useful for copied text that contains unnecessary spaces or line breaks."}] },
  "pdf-tools": { ko:[{q:"PDF 작업도 브라우저에서 처리되나요?",a:"지원되는 PDF 작업은 브라우저에서 처리하도록 설계되어 있습니다. 중요한 문서는 처리 후 결과를 확인하고 원본을 별도로 보관하세요."}], en:[{q:"Are PDF operations processed in the browser?",a:"Supported PDF operations are designed to run in the browser. Check important documents after processing and keep the original separately."}] }
};


const extendedFaqs: typeof faqItems = {
  "qr-code": {
    ko: [
      {q:"어떤 종류의 QR 코드를 만들 수 있나요?",a:"URL, 일반 텍스트, 이메일 주소, 전화번호, Wi-Fi 접속 정보를 선택해 만들 수 있습니다. 입력 유형에 맞는 정보가 정확한지 확인한 뒤 생성하세요."},
      {q:"Wi-Fi QR 코드에 비밀번호가 포함되나요?",a:"네. Wi-Fi 접속용 QR 코드에는 입력한 네트워크 이름과 보안 방식, 비밀번호 정보가 인코딩됩니다. 공개 장소에 게시하면 주변 사람이 네트워크에 접속할 수 있으므로 공유 범위를 고려하세요."},
      {q:"QR 코드를 인쇄하기 전에 무엇을 확인해야 하나요?",a:"다운로드한 PNG를 실제 인쇄 크기로 출력하거나 화면에 표시해 여러 스마트폰으로 스캔해 보세요. 주변 여백이 잘리지 않았는지, 인쇄 후에도 명암 대비가 충분한지, 연결 주소와 입력 내용이 맞는지 확인하세요."}
    ],
    en: [
      {q:"What types of QR codes can I create?",a:"You can create codes for URLs, plain text, email addresses, phone numbers, and Wi-Fi connection details. Check the entered information before generating the code."},
      {q:"Does a Wi-Fi QR code contain the password?",a:"Yes. A Wi-Fi QR code encodes the network name, security type, and password you enter. Anyone who can scan a publicly displayed code may be able to join that network, so consider where you share it."},
      {q:"What should I check before printing a QR code?",a:"Test the downloaded PNG at its intended print size with more than one phone if possible. Check that the quiet zone is not cropped, contrast remains clear, and the encoded URL or text is correct."}
    ]
  },
  "calculator": {
    ko: [
      {q:"할인율과 할인 금액은 어떻게 계산하나요?",a:"할인 금액은 기준 가격에 할인율을 곱한 뒤 100으로 나눠 계산하고, 최종 가격은 기준 가격에서 할인 금액을 뺍니다. 예를 들어 20,000원에 15% 할인을 적용하면 3,000원이 할인되어 17,000원입니다."},
      {q:"부가세 포함 금액과 별도 금액을 구분해야 하나요?",a:"네. 입력한 가격이 부가세 포함인지 별도인지에 따라 해석이 달라집니다. 이 도구의 계산 결과는 입력값을 바탕으로 한 참고값이므로 실제 세금 신고나 거래에는 적용되는 세율과 과세 기준을 확인하세요."},
      {q:"마진율과 원가 대비 인상률은 같은 뜻인가요?",a:"같지 않습니다. 마진율은 이익을 판매가로 나눈 비율이고, 원가 대비 인상률은 이익을 원가로 나눈 비율입니다. 같은 판매가와 원가라도 두 비율은 서로 다를 수 있습니다."}
    ],
    en: [
      {q:"How are a discount amount and discounted price calculated?",a:"The discount amount is the original price multiplied by the discount rate and divided by 100. Subtract that amount from the original price. For example, 15% off 20,000 means 3,000 off and a final price of 17,000."},
      {q:"Should I distinguish VAT-inclusive and VAT-exclusive prices?",a:"Yes. The meaning of a result depends on whether the entered price includes VAT. Treat the calculation as an estimate and verify the applicable tax rate and rules for actual transactions or filings."},
      {q:"Are profit margin and markup the same?",a:"No. Profit margin divides profit by the selling price, while markup divides profit by cost. The percentages can differ even when they use the same cost and selling price."}
    ]
  },
  "loan-calculator": {
    ko: [
      {q:"이 계산기는 어떤 상환 방식을 기준으로 하나요?",a:"입력한 원금과 연이율, 기간을 바탕으로 매월 같은 금액을 내는 원리금균등 상환액을 추정합니다. 원금균등이나 만기일시상환 등 다른 방식의 실제 상환액과는 다릅니다."},
      {q:"금리가 0%이면 어떻게 계산하나요?",a:"이자 없이 원금을 전체 상환 개월 수로 나눈 월 납입액을 계산합니다. 실제 대출에는 별도 수수료나 부대 비용이 있을 수 있습니다."},
      {q:"계산 결과가 은행의 실제 상환액과 다른 이유는 무엇인가요?",a:"실제 상품은 금리 적용일, 일수 계산, 우대금리, 수수료, 상환 일정과 중도상환 조건 등이 다를 수 있습니다. 계약 전 금융기관의 상환 일정표와 총 비용을 확인하세요."}
    ],
    en: [
      {q:"Which repayment method does this calculator estimate?",a:"It estimates equal monthly payments using the principal, annual rate, and term. Actual payments under equal-principal or bullet repayment schedules will differ."},
      {q:"What happens when the interest rate is 0%?",a:"The principal is divided by the total number of monthly payments, with no interest added. A real loan may still include separate fees or other costs."},
      {q:"Why might the result differ from a bank's payment schedule?",a:"Lenders may use different rate dates, day-count conventions, promotional rates, fees, payment dates, or early-repayment terms. Review the lender's official schedule and total borrowing cost before signing."}
    ]
  },
  "installment-calculator": {
    ko: [
      {q:"할부 계산은 어떤 방식으로 월 납입액을 추정하나요?",a:"입력한 원금과 연이율을 월이율로 환산하고 개월 수를 적용해 매월 같은 금액을 내는 방식으로 추정합니다."},
      {q:"무이자 할부 행사도 계산할 수 있나요?",a:"금리를 0으로 입력하면 이자를 제외하고 원금을 개월 수로 나눈 금액을 확인할 수 있습니다. 다만 카드사별 행사 조건이나 별도 수수료는 반영되지 않을 수 있습니다."},
      {q:"실제 카드 명세서 금액과 다를 수 있나요?",a:"네. 카드사 수수료, 무이자·부분 무이자 조건, 첫 결제일과 청구 규칙에 따라 실제 금액이 달라질 수 있으므로 결제 화면의 안내를 확인하세요."}
    ],
    en: [
      {q:"How does the installment calculator estimate monthly payments?",a:"It converts the entered annual rate to a monthly rate and estimates equal monthly payments over the selected number of months."},
      {q:"Can I estimate an interest-free installment plan?",a:"Entering 0% estimates the principal divided by the number of months. Issuer-specific promotions or separate fees may not be included."},
      {q:"Can the result differ from my card statement?",a:"Yes. Issuer fees, promotional or partial-interest-free terms, the first payment date, and billing rules can change the actual amount. Check the payment terms shown by your card provider."}
    ]
  },
  "unit-converter": {
    ko: [
      {q:"어떤 단위 범주를 변환할 수 있나요?",a:"길이, 무게, 면적, 부피, 온도, 데이터 용량 범주의 지원 단위를 변환할 수 있습니다. 면적에는 평 단위도 포함되므로 해외 단위와 비교할 때 기준을 확인하세요."},
      {q:"데이터 용량은 1000과 1024 중 어느 기준인가요?",a:"이 도구는 KB부터 상위 데이터 단위로 올라갈 때 1024 기준을 사용합니다. 저장장치 제조사나 네트워크 서비스가 1000 기준을 사용하는 경우 표시값이 다를 수 있습니다."},
      {q:"온도 변환도 단순히 곱하거나 나누나요?",a:"아닙니다. 섭씨·화씨·켈빈은 기준점과 간격이 다르므로 각 온도 단위에 맞는 변환식을 적용합니다."}
    ],
    en: [
      {q:"Which unit categories can I convert?",a:"Supported categories include length, weight, area, volume, temperature, and data size. Area conversions include pyeong, so check the unit convention when comparing international measurements."},
      {q:"Does the data converter use 1,000 or 1,024 steps?",a:"This tool uses 1,024-based steps from KB to larger data units. Storage manufacturers and network services may use decimal 1,000-based units, which can produce different displayed values."},
      {q:"Is temperature converted by simply multiplying or dividing?",a:"No. Celsius, Fahrenheit, and Kelvin have different zero points and scales, so the conversion uses the appropriate temperature formulas."}
    ]
  },
  "time-calculator": {
    ko: [
      {q:"자정을 넘는 시간도 계산할 수 있나요?",a:"종료 시각이 시작 시각보다 이르면 다음 날 종료된 것으로 간주합니다. 예를 들어 22:30부터 01:00까지는 2시간 30분으로 계산됩니다."},
      {q:"휴식 시간을 빼고 실제 작업 시간을 확인할 수 있나요?",a:"휴식 시간을 분 단위로 입력하면 전체 시간에서 해당 시간을 제외한 결과를 확인할 수 있습니다. 입력한 휴식 시간이 전체 구간보다 길지 않은지 확인하세요."},
      {q:"며칠에 걸친 근무 시간도 계산하나요?",a:"이 도구는 시작·종료 시각 사이의 하루 경계 계산을 위한 간단한 도구이며, 여러 날짜에 걸친 교대 근무나 복잡한 근태 기록에는 적합하지 않습니다."}
    ],
    en: [
      {q:"Can it calculate a time interval that crosses midnight?",a:"Yes. If the end time is earlier than the start time, it is treated as the following day. For example, 22:30 to 01:00 is 2 hours and 30 minutes."},
      {q:"Can I subtract a break from the total duration?",a:"Enter the break in minutes to subtract it from the elapsed time. Make sure the break is not longer than the full interval."},
      {q:"Can it calculate shifts spanning several days?",a:"It is a simple time-of-day calculator with support for crossing midnight, not a full timesheet tool for multi-day shifts or complex attendance records."}
    ]
  },
  "text-tools": {
    ko: [
      {q:"한글 글자 수와 바이트 수가 다른 이유는 무엇인가요?",a:"글자 수는 입력된 문자 개수를 세고, UTF-8 바이트 수는 문자를 인코딩했을 때 필요한 바이트를 셉니다. 한글 한 글자는 일반적으로 UTF-8에서 3바이트이므로 두 값이 다를 수 있습니다."},
      {q:"공백과 줄바꿈도 계산에 포함되나요?",a:"입력한 텍스트를 기준으로 계산하므로 공백과 줄바꿈도 결과에 영향을 줄 수 있습니다. 특정 서비스의 글자 수 제한과 비교할 때는 해당 서비스가 공백·이모지·줄바꿈을 세는 방식을 확인하세요."},
      {q:"입력한 텍스트가 서버로 전송되나요?",a:"글자 수와 바이트 수 계산은 브라우저에서 수행되며 입력 텍스트를 계산 목적으로 서버에 보내지 않습니다."},
      {q:"이모지나 특수문자는 어떻게 계산되나요?",a:"글자 수는 JavaScript 문자열 길이를 기준으로 하므로 일부 이모지처럼 UTF-16 코드 단위 여러 개로 표현되는 문자는 2 이상으로 계산될 수 있습니다. 바이트 수는 UTF-8 인코딩 결과를 기준으로 합니다."}
    ],
    en: [
      {q:"Why are Korean character count and byte count different?",a:"Character count measures the number of characters, while UTF-8 byte count measures the encoded data length. A Korean syllable commonly uses three bytes in UTF-8, so the totals can differ."},
      {q:"Are spaces and line breaks included?",a:"The calculation is based on the text you enter, so spaces and line breaks can affect the result. Check how the destination service counts spaces, emoji, and line breaks before relying on a limit."},
      {q:"Is my text sent to a server?",a:"Character and byte counting run in your browser; the entered text is not sent to a server for counting."},
      {q:"How are emoji and special characters counted?",a:"Character count follows JavaScript string length, so some emoji represented by multiple UTF-16 code units may count as more than one. Byte count is based on the UTF-8 encoded result."}
    ]
  },
  "text-cleaner": {
    ko: [
      {q:"중복 줄 제거는 어떤 줄을 남기나요?",a:"같은 내용의 줄이 반복되면 첫 번째 줄을 남기고 뒤에 나오는 동일한 줄을 제거합니다. 대소문자나 문장부호가 다른 줄은 서로 다른 내용으로 취급될 수 있습니다."},
      {q:"빈 줄을 모두 제거해야 하나요?",a:"아닙니다. 문단 구분이 필요한 글이라면 빈 줄을 유지하고, 목록이나 데이터처럼 줄 간격이 불필요한 경우에만 빈 줄 제거를 선택하세요."},
      {q:"정리한 텍스트를 바로 게시해도 되나요?",a:"정리 후 문단, 목록, 코드 조각, 표처럼 줄바꿈이 의미를 갖는 부분이 유지됐는지 확인한 다음 복사하거나 저장하세요."}
    ],
    en: [
      {q:"Which lines remain when duplicate lines are removed?",a:"The first occurrence is kept and later identical lines are removed. Lines with different capitalization or punctuation may be treated as different text."},
      {q:"Should I remove every blank line?",a:"Not necessarily. Keep blank lines when they separate paragraphs; remove them only when line spacing is unnecessary, such as in some lists or data."},
      {q:"Can I publish the cleaned text immediately?",a:"Review the result first, especially paragraph breaks, lists, code snippets, and tables where line breaks may carry meaning."}
    ]
  },
  "pdf-tools": {
    ko: [
      {q:"이미지로 PDF를 만들 때 어떤 이미지 형식을 사용할 수 있나요?",a:"현재 이미지에서 PDF 만들기 기능은 JPG와 PNG 이미지를 지원합니다. 다른 형식은 먼저 이미지 변환 도구에서 지원되는 형식으로 바꾼 뒤 사용하세요."},
      {q:"PDF 페이지를 합치거나 순서를 바꿀 수 있나요?",a:"여러 PDF를 선택해 하나로 합칠 수 있고, 페이지 관리 기능에서 선택한 페이지를 삭제하거나 순서를 변경할 수 있습니다. 저장 전 페이지 순서를 다시 확인하세요."},
      {q:"PDF 분할은 어떤 방식으로 진행되나요?",a:"시작 페이지와 끝 페이지를 지정해 해당 범위의 새 PDF를 만들 수 있습니다. 입력한 페이지 번호가 문서의 실제 페이지 수 안에 있는지 확인하세요."},
      {q:"PDF 파일의 내용을 서버에 업로드하나요?",a:"지원되는 PDF 작업은 브라우저에서 처리하도록 설계되어 있습니다. 민감한 문서는 작업 전후에 파일을 직접 확인하고 원본을 별도로 보관하세요."},
      {q:"PDF를 합칠 때 파일 순서는 어떻게 정해지나요?",a:"선택 목록에 표시된 순서대로 병합됩니다. 병합 버튼을 누르기 전에 파일 목록의 순서를 확인하세요."},
      {q:"페이지 삭제와 페이지 순서 변경은 어떻게 구분하나요?",a:"삭제할 페이지에서는 ‘삭제 선택’을 누르고, 순서를 바꿀 페이지에서는 ‘순서 선택’을 누른 뒤 위·아래 버튼을 사용하세요."},
      {q:"PDF 분할 범위의 시작 페이지와 끝 페이지도 포함되나요?",a:"네. 시작 페이지와 끝 페이지를 모두 포함해 새 PDF를 만듭니다. 예를 들어 3~6을 입력하면 3, 4, 5, 6페이지가 저장됩니다."},
      {q:"PDF 정보 확인에서 무엇을 볼 수 있나요?",a:"현재는 전체 페이지 수와 파일 크기를 확인할 수 있습니다. 문서 제목이나 작성자, 본문 텍스트를 분석하는 기능은 제공하지 않습니다."}
    ],
    en: [
      {q:"Which image formats can I use to create a PDF?",a:"The image-to-PDF feature currently supports JPG and PNG images. Convert other formats to a supported image format first."},
      {q:"Can I merge PDFs or change page order?",a:"You can select multiple PDFs to merge and use page management to delete or reorder pages. Review the final page sequence before saving."},
      {q:"How does PDF splitting work?",a:"Enter a start page and an end page to create a new PDF containing that range. Make sure the page numbers are within the document's actual page count."},
      {q:"Are PDF files uploaded to a server for processing?",a:"Supported PDF operations are designed to run in your browser. Review sensitive documents before and after processing and keep a separate original copy."},
      {q:"How is the order of merged PDF files determined?",a:"PDFs are merged in the order shown in the selected-file list. Review that list before starting the merge."},
      {q:"How do I distinguish page deletion from page reordering?",a:"Use “Select delete” to mark pages for removal. Use “Reorder” to choose one page, then move it with the up/down buttons."},
      {q:"Are the start and end pages included when splitting a PDF?",a:"Yes. Both boundary pages are included. For example, a range of 3 to 6 creates a PDF containing pages 3, 4, 5, and 6."},
      {q:"What information does the PDF info tool show?",a:"It currently shows the total page count and file size. It does not extract the document title, author, or text content."}
    ]
  }
};
Object.assign(faqItems, extendedFaqs);

const extendedExamples: typeof usageExamples = {
  "qr-code": {ko:["이메일 QR 코드를 만들어 전단이나 명함에 넣고, 스캔했을 때 메일 작성 화면이 열리는지 확인할 수 있습니다.","매장 방문객용 Wi-Fi QR 코드를 만들되, 손님에게 공개해도 되는 별도 네트워크 정보를 사용하는 것이 좋습니다."],en:["Create an email QR code for a flyer or business card, then scan it to confirm that it opens the expected mail app.","Create a Wi-Fi QR code for visitors, preferably using a separate guest network intended for sharing."]},
  "calculator": {ko:["20,000원에 15% 할인을 적용해 할인액 3,000원과 최종 금액 17,000원을 확인할 수 있습니다.","원가 8,000원과 판매가 12,000원을 입력해 이익과 마진율, 원가 대비 인상률의 차이를 살펴볼 수 있습니다."],en:["Apply a 15% discount to 20,000 to check the 3,000 savings and 17,000 final price.","Enter a cost of 8,000 and a selling price of 12,000 to compare profit, margin, and markup."]},
  "loan-calculator": {ko:["원금 1,000만원, 연 4%, 1년 조건을 입력해 원리금균등 방식의 예상 월 납입액과 총 이자를 살펴볼 수 있습니다.","금리나 기간을 하나씩 바꿔 월 납입액과 총 이자가 어떻게 달라지는지 시나리오별로 비교할 수 있습니다."],en:["Enter a principal of 10,000,000, a 4% annual rate, and a one-year term to estimate equal monthly payments and total interest.","Change one rate or term at a time to compare how monthly payments and total interest respond."]},
  "installment-calculator": {ko:["100만원을 연 4%, 12개월 조건으로 입력해 예상 월 납입액과 총 이자를 확인할 수 있습니다.","같은 원금을 6개월과 12개월로 각각 계산해 월 부담과 전체 이자 차이를 비교할 수 있습니다."],en:["Enter 1,000,000 at 4% annually over 12 months to estimate monthly payments and total interest.","Compare the same principal over 6 and 12 months to see the difference in monthly cost and total interest."]},
  "unit-converter": {ko:["가구의 가로 길이를 120cm에서 인치로 바꿔 해외 쇼핑몰의 제품 규격과 비교할 수 있습니다.","실내 면적을 제곱미터와 평으로 각각 확인해 부동산 안내에 사용된 단위를 이해할 수 있습니다."],en:["Convert a 120 cm furniture width to inches when comparing dimensions on an international store.","Convert a room area between square meters and pyeong to understand property listings that use different units."]},
  "time-calculator": {ko:["22:30 시작, 01:00 종료, 휴식 30분을 입력해 실제 작업 시간이 2시간인지 확인할 수 있습니다.","회의 시작과 종료 시각을 입력해 소요 시간을 확인하고 일정 사이에 필요한 여유 시간을 계산할 수 있습니다."],en:["Enter 22:30 as the start, 01:00 as the end, and a 30-minute break to check a net duration of 2 hours.","Enter meeting start and end times to estimate duration and plan the gap before the next appointment."]},
  "text-tools": {ko:["한글 문장과 영문 문장을 함께 입력해 글자 수와 UTF-8 바이트 수가 어떻게 달라지는지 비교할 수 있습니다.","게시물 제목이나 소개 문구를 입력해 플랫폼에 붙여넣기 전에 길이를 점검할 수 있습니다."],en:["Enter Korean and English sentences together to compare character count with UTF-8 byte size.","Check the length of a post title or description before pasting it into a platform with a text limit."]},
  "text-cleaner": {ko:["웹페이지에서 복사한 목록에 섞인 빈 줄과 반복 줄을 정리한 뒤 항목 순서가 유지됐는지 확인할 수 있습니다.","스프레드시트에서 복사한 텍스트의 줄 앞뒤 공백을 제거하고 필요한 빈 줄은 남겨 문단 구조를 보존할 수 있습니다."],en:["Clean blank and repeated lines from a list copied from a web page, then verify that the item order remains intact.","Trim leading and trailing spaces from spreadsheet text while keeping intentional blank lines that preserve paragraph structure."]},
  "pdf-tools": {ko:["영수증이나 스캔한 JPG·PNG 여러 장을 한 PDF로 묶고 페이지 순서가 올바른지 확인할 수 있습니다.","긴 PDF에서 필요한 페이지 범위를 새 파일로 분리한 뒤 첫 페이지와 마지막 페이지가 의도한 범위인지 확인할 수 있습니다."],en:["Combine several JPG or PNG scans into one PDF and verify that the pages appear in the intended order.","Extract a needed page range into a new PDF and check that the first and last pages match the requested range."]}
};
Object.assign(usageExamples, extendedExamples);


/**
 * Additional practical guidance for the main tool pages.
 * Kept separate from the core page definitions so the existing content,
 * tool behavior, FAQ data, and shared page rendering remain unchanged.
 */
const contentDepthSections: Partial<Record<PageKey, Partial<Record<Lang, Array<[string, string]>>>>> = {
  "batch-converter": {
    ko: [
      ["여러 파일을 한 번에 처리할 때","일괄 변환은 같은 출력 형식과 품질 설정을 여러 이미지에 적용할 때 유용합니다. 서로 다른 목적의 이미지가 섞여 있다면 변환 전에 파일을 목적별로 나누고, 결과 목록에서 각 파일의 성공 여부를 확인하세요."],
      ["파일 선택과 결과 관리","현재 한 번에 최대 30개의 지원 이미지 파일을 선택할 수 있습니다. 파일 수가 많거나 원본 크기가 큰 경우 기기 메모리와 브라우저 성능에 따라 처리 시간이 달라질 수 있으므로, 문제가 생기면 파일 수를 줄여 나누어 처리하세요."]
    ],
    en: [
      ["Working with multiple files","Batch conversion is useful when several images need the same output format and quality setting. If the images serve different purposes, group them before conversion and review the status of every result."],
      ["Selecting files and managing results","You can select up to 30 supported image files in one batch. Processing time can vary with device memory, browser performance, and source file size. If a batch is difficult to process, split it into smaller groups."]
    ]
  },
  "qr-code": {
    ko: [
      ["QR 유형에 맞는 정보 입력","웹 주소는 오타나 불필요한 공백이 없는지 확인하고, 이메일·전화번호는 실제 연결할 연락처를 입력하세요. Wi-Fi QR에는 네트워크 이름과 보안 정보가 포함될 수 있으므로 공개용으로 만들 때는 개인용 네트워크 대신 게스트 네트워크를 사용하는 편이 안전합니다."],
      ["화면과 인쇄물에서 읽히는지 확인","QR 코드는 생성 직후 화면에서 보이는 것만으로 충분하지 않습니다. 다운로드한 이미지를 실제 게시 크기로 표시하거나 인쇄한 뒤 여러 기기에서 스캔해 보세요. 코드 주변의 여백을 자르지 말고 배경과 코드의 명암 대비를 유지하세요."]
    ],
    en: [
      ["Enter information for the right QR type","Check URLs for typos and extra spaces, and make sure email addresses or phone numbers point to the intended contact. A Wi-Fi QR code can contain network credentials, so a guest network is safer than sharing details for a personal network."],
      ["Test screen and print readability","Seeing a generated QR code on screen is not enough. Test the downloaded image at its intended display or print size, preferably with more than one device. Keep the clear margin around the code and maintain strong contrast with its background."]
    ]
  },
  "calculator": {
    ko: [
      ["계산 전에 기준값을 먼저 정하세요","할인·비율·마진 계산은 어떤 값을 기준으로 삼는지에 따라 해석이 달라집니다. 할인율은 원래 가격을 기준으로 하고, 마진율은 판매가를 기준으로 하며, 인상률은 원가를 기준으로 합니다. 입력값의 단위와 세금 포함 여부도 먼저 확인하세요."],
      ["결과를 실제 거래에 적용할 때","계산 결과는 입력한 숫자와 선택한 계산 방식에 따른 참고값입니다. 반올림, 부가세, 배송비, 쿠폰 중복, 플랫폼 수수료 등 실제 거래 조건이 추가되면 최종 금액이 달라질 수 있으므로 결제·정산 전 해당 서비스의 조건을 확인하세요."]
    ],
    en: [
      ["Set the reference value before calculating","Discount, percentage, and margin calculations depend on which value is used as the reference. A discount is based on the original price, margin is based on the selling price, and markup is based on cost. Check units and whether tax is included before entering values."],
      ["Applying a result to a real transaction","The result is a reference based on the numbers and calculation method entered. Rounding, VAT, shipping, combined coupons, and platform fees can change the final amount, so review the applicable terms before payment or settlement."]
    ]
  },
  "loan-calculator": {
    ko: [
      ["월 납입액과 총이자를 함께 비교하세요","대출 기간을 늘리면 월 납입액은 낮아질 수 있지만 전체 기간에 걸쳐 부담하는 이자는 커질 수 있습니다. 금리와 기간을 한 번에 여러 개 바꾸기보다 한 항목씩 조정해 월 납입액과 총 상환액의 변화를 비교하세요."],
      ["계산에 포함되지 않을 수 있는 비용","계산값은 입력한 원금·연이율·기간을 바탕으로 한 추정치이며 금융기관의 실제 상환 일정과 일치한다고 보장하지 않습니다. 우대금리 조건, 보증료, 인지세, 기타 수수료, 금리 변동 및 중도상환 비용은 별도로 확인해야 합니다."]
    ],
    en: [
      ["Compare the monthly payment with total interest","A longer loan term may reduce the monthly payment while increasing the total interest paid over time. Change one input at a time and compare the monthly payment with the overall repayment amount."],
      ["Costs that may not be included","The estimate is based on the principal, annual rate, and term entered; it is not guaranteed to match a lender's schedule. Check eligibility conditions for promotional rates, guarantee fees, taxes, other charges, rate changes, and early-repayment costs separately."]
    ]
  },
  "installment-calculator": {
    ko: [
      ["기간별 월 부담과 전체 비용 비교","같은 구매 금액이라도 할부 개월 수와 적용 금리에 따라 월 납입액과 전체 이자가 달라집니다. 짧은 기간과 긴 기간을 각각 계산해 매월 감당할 금액뿐 아니라 최종적으로 지불할 총액도 함께 비교하세요."],
      ["무이자·부분 무이자 조건 확인","계산기에 0%를 입력한 결과는 이자를 단순 제외한 추정값입니다. 실제 카드 할부 행사에는 적용 대상 가맹점, 특정 개월 수, 수수료 부담 회차 등 별도 조건이 있을 수 있으므로 결제 단계에서 카드사와 판매자의 안내를 확인하세요."]
    ],
    en: [
      ["Compare monthly affordability and total cost","The same purchase amount can produce different monthly payments and total interest depending on the term and rate. Compare shorter and longer terms, considering both the monthly amount and the final total paid."],
      ["Check interest-free and partial-interest promotions","A 0% result is a simple estimate that excludes interest. Actual card promotions may depend on eligible merchants, selected terms, or which installments carry fees. Review the issuer's and seller's conditions at checkout."]
    ]
  },
  "unit-converter": {
    ko: [
      ["단위 체계를 확인하고 비교하세요","같은 이름처럼 보이는 단위라도 국가·산업·제품 분야에 따라 표기 관행이 다를 수 있습니다. 해외 쇼핑의 제품 치수, 조리법의 부피, 부동산 면적처럼 다른 기준을 비교할 때는 원래 단위와 변환 결과를 함께 확인하세요."],
      ["데이터 용량과 반올림에 유의하세요","데이터 단위는 1000 기준과 1024 기준이 혼용될 수 있습니다. 이 도구의 데이터 변환 결과는 안내된 계산 기준에 따른 값이며, 저장장치나 통신 서비스가 표시하는 수치와 다를 수 있습니다. 소수점 반올림으로 작은 차이가 생길 수도 있습니다."]
    ],
    en: [
      ["Check the measurement convention","Similar unit labels can follow different conventions across countries, industries, or product categories. When comparing international product dimensions, recipe quantities, or property areas, keep the original unit visible alongside the converted value."],
      ["Understand data-size conventions and rounding","Data units may use either decimal 1,000-based or binary 1,024-based steps. This tool follows the convention described in its guide, which may differ from figures shown by storage manufacturers or network providers. Decimal rounding can also create small differences."]
    ]
  },
  "time-calculator": {
    ko: [
      ["자정을 넘는 일정과 휴식 시간","종료 시각이 시작 시각보다 이른 경우 다음 날 종료되는 일정으로 계산할 수 있습니다. 야간 근무나 장시간 작업은 시작일과 종료일을 별도로 기록해 두고, 휴식 시간을 입력했다면 실제 휴식이 전체 구간 안에 포함되는지 확인하세요."],
      ["근태·급여 계산에는 별도 기준이 필요합니다","단순 시간 차이는 출퇴근 기록이나 일정 계획에 참고할 수 있지만, 법정 근로시간·연장근로·야간수당·휴일수당 계산에는 고용 형태와 지역 법령, 사업장 규정이 영향을 줍니다. 급여 산정에는 공식 근태 기록과 적용 기준을 확인하세요."]
    ],
    en: [
      ["Overnight schedules and breaks","If the end time is earlier than the start time, the interval can be treated as ending the following day. For overnight work or long tasks, record the actual start and end dates separately and make sure any break entered falls within the interval."],
      ["Timekeeping and payroll need additional rules","A simple duration can help with scheduling or reviewing a time interval, but legal working hours, overtime, night premiums, and holiday pay depend on employment terms and local rules. Use official time records and applicable policies for payroll."]
    ]
  },
  "text-tools": {
    ko: [
      ["글자 수 제한이 있는 곳에 붙여넣기 전","게시물 제목, 소개 문구, 신청서 답변처럼 길이 제한이 있는 텍스트는 입력 후 글자 수와 UTF-8 바이트 수를 각각 확인하세요. 서비스마다 공백·줄바꿈·이모지를 세는 방식이 다르므로 최종 입력란에서 표시되는 제한도 확인하는 것이 안전합니다."],
      ["문자 수와 사람이 인식하는 글자 수의 차이","일부 이모지나 결합 문자는 화면에서 한 글자처럼 보여도 내부 문자열에서는 여러 코드 단위로 표현될 수 있습니다. 따라서 도구의 문자 수와 특정 플랫폼의 글자 수가 다를 수 있으며, 엄격한 제한이 있는 경우 대상 플랫폼에서 최종 확인하세요."]
    ],
    en: [
      ["Before pasting into a field with a length limit","For post titles, descriptions, or application responses, check both character count and UTF-8 byte size. Services differ in how they count spaces, line breaks, and emoji, so also review the limit shown in the destination field."],
      ["String length is not always the same as perceived characters","Some emoji and combining characters look like one symbol but are represented by multiple code units internally. The tool's count may therefore differ from a platform's count. Verify the final text in the destination service when the limit is strict."]
    ]
  },
  "text-cleaner": {
    ko: [
      ["정리 옵션은 원문 복사본으로 시험하세요","공백이나 빈 줄을 제거하면 문단 간격, 목록 구조, 코드 들여쓰기처럼 의미가 있는 서식도 달라질 수 있습니다. 중요한 문서는 원본을 보관하고, 일부 문단에 먼저 적용해 결과가 의도와 맞는지 확인한 뒤 전체 텍스트를 정리하세요."],
      ["정리 후 확인할 항목","중복 줄 제거 후에는 서로 다른 항목이 우연히 같은 문장으로 처리되지 않았는지 확인하세요. 복사한 텍스트에 표·코드·주소·번호 목록이 포함되어 있다면 줄 순서와 구분 기호가 유지됐는지 살펴보고 필요한 부분을 직접 수정하세요."]
    ],
    en: [
      ["Test cleanup options on a copy","Removing spaces or blank lines can also change meaningful formatting, such as paragraph spacing, list structure, or code indentation. Keep the original and test the options on a small section before cleaning the full text."],
      ["Review the result after cleaning","After removing duplicate lines, make sure distinct items were not unintentionally treated as identical. If the copied text contains tables, code, URLs, or numbered lists, check that line order and separators remain correct."]
    ]
  },
  "pdf-tools": {
    ko: [
      ["문서 목적에 맞게 PDF 결과 확인","이미지를 PDF로 만들거나 여러 문서를 병합한 뒤에는 페이지 수, 순서, 방향, 잘림 여부를 확인하세요. 스캔 이미지를 PDF로 묶을 때는 글자가 읽히는지 확대해 보고, 제출용 문서라면 제출처가 요구하는 페이지 크기와 파일 용량도 확인하세요."],
      ["원본과 민감한 문서 관리","페이지 삭제·분할·재정렬은 새 결과 파일을 만드는 작업이므로 원본을 별도로 보관하세요. 브라우저에서 처리되는 기능이라도 공유 기기에서는 다운로드 폴더와 최근 파일 목록에 문서가 남을 수 있으므로 작업 후 기기 사용 환경을 확인하세요."]
    ],
    en: [
      ["Review the PDF for its intended purpose","After creating a PDF from images or merging documents, check the page count, order, orientation, and cropping. Zoom in to confirm that scanned text is readable, and check page-size and file-size requirements when submitting a document."],
      ["Manage originals and sensitive documents","Page deletion, splitting, and reordering create a new result file, so keep the original separately. Even when a feature runs in the browser, downloaded documents may remain in the Downloads folder or recent-file lists on a shared device."]
    ]
  }
};

for (const [key, localized] of Object.entries(contentDepthSections) as [PageKey, Partial<Record<Lang, Array<[string, string]>>>][]) {
  for (const language of ["ko", "en"] as const) {
    const target = pages[key][language];
    const extra = localized[language];
    if (target && extra) target.sections.push(...extra);
  }
}


/** Extra practical guidance for the remaining image tools, in both languages. */
const imageContentDepthSections: Partial<Record<PageKey, Partial<Record<Lang, Array<[string, string]>>>>> = {
  "image-converter": {
    ko: [
      ["투명도와 사진 품질을 고려한 형식 선택","JPG는 투명 배경을 지원하지 않으므로 투명한 로고를 JPG로 바꾸면 배경이 단색으로 채워질 수 있습니다. 사진은 WebP나 AVIF를 비교해 보고, 호환성이 중요한 문서나 서비스에서는 요구하는 형식을 우선 선택하세요."],
      ["원본과 변환 결과를 함께 보관하세요","변환은 색상 프로파일, 메타데이터, 애니메이션 지원 등에 영향을 줄 수 있습니다. 중요한 사진이나 디자인 파일은 원본을 보관하고, 결과 파일을 실제 사용할 서비스에 올리기 전에 열어 색상과 투명도가 의도대로 유지됐는지 확인하세요."]
    ],
    en: [
      ["Choose a format based on transparency and image content","JPG does not support transparent backgrounds, so converting a transparent logo to JPG may replace transparency with a solid background. Compare WebP or AVIF for photos, and use the format required by the destination service when compatibility is important."],
      ["Keep the original alongside the converted file","Conversion can affect color profiles, metadata, and animation support. Keep the source for important photos or design assets, and open the result before uploading it to confirm that colors and transparency look as expected."]
    ]
  },
  "image-compressor": {
    ko: [
      ["이미지 종류에 따라 압축 품질을 다르게 선택하세요","풍경이나 인물 사진은 중간 품질에서도 자연스럽게 보일 수 있지만, 작은 글씨가 있는 캡처 화면이나 선이 많은 도표는 압축 흔적이 더 쉽게 드러납니다. 같은 파일을 여러 품질로 시험하고 실제 표시 크기에서 비교하세요."],
      ["압축률보다 최종 사용 조건을 우선하세요","웹 업로드 제한이 있다면 결과 파일의 실제 용량을 확인하고, 이메일이나 문서에 첨부한다면 수신자가 읽을 수 있는 선명도를 유지하세요. 반복해서 압축하면 화질이 더 저하될 수 있으므로 가능하면 매번 원본에서 새 결과를 만드세요."]
    ],
    en: [
      ["Choose compression quality for the type of image","A landscape or portrait may look natural at a medium setting, while screenshots with small text and diagrams with fine lines reveal compression artifacts more easily. Test more than one quality level and compare at the size people will actually view."],
      ["Prioritize the final use, not just the compression ratio","If a website has an upload limit, check the result's actual file size. For email or documents, preserve enough clarity for the recipient to read the image. Repeated compression can reduce quality, so create each new version from the original when possible."]
    ]
  },
  "image-resizer": {
    ko: [
      ["화면 표시 크기와 픽셀 크기를 구분하세요","웹페이지에서 이미지가 표시되는 CSS 크기와 파일 자체의 픽셀 크기는 다를 수 있습니다. 고해상도 화면에서는 표시 크기보다 큰 픽셀 이미지가 필요할 수 있으므로, 게시 위치와 기기 환경을 고려해 목표 크기를 정하세요."],
      ["확대와 축소 결과를 각각 확인하세요","축소는 불필요한 픽셀을 줄이는 데 유용하지만, 확대는 원본에 없던 세부 정보를 복원하지 못합니다. 작은 원본을 크게 확대해야 한다면 선명도 저하를 예상하고, 가능하면 더 큰 원본을 사용하세요."]
    ],
    en: [
      ["Distinguish display size from pixel dimensions","The CSS size at which an image appears on a webpage can differ from the image file's pixel dimensions. High-density screens may need more pixels than the displayed CSS size, so choose target dimensions with the destination and devices in mind."],
      ["Review enlargements and reductions separately","Downsizing can remove unnecessary pixels, but enlarging cannot restore detail that was not present in the source. If a small original must be enlarged, expect some loss of sharpness and use a larger source when available."]
    ]
  },
  "image-size-compare": {
    ko: [
      ["용량 차이와 시각적 품질은 별개입니다","파일 크기가 작아졌다는 사실만으로 이미지가 더 좋아졌다고 판단할 수는 없습니다. 비교하는 두 파일의 픽셀 크기와 실제 보이는 품질을 함께 확인하고, 글자·경계·질감처럼 중요한 부분을 확대해 살펴보세요."],
      ["비교 결과를 기록할 때","압축이나 변환 설정을 평가한다면 원본 파일, 출력 형식, 픽셀 크기, 설정값을 함께 기록하세요. 같은 조건으로 비교해야 어떤 설정이 용량을 줄였는지 나중에도 재현하고 판단하기 쉽습니다."]
    ],
    en: [
      ["File size and visual quality are different measures","A smaller file is not automatically a better image. Compare pixel dimensions and visible quality as well as file size, zooming in on important details such as text, edges, and textures."],
      ["Record the conditions when comparing results","When evaluating compression or conversion settings, note the source file, output format, pixel dimensions, and settings used. Consistent conditions make it easier to reproduce the comparison and identify which setting reduced the file size."]
    ]
  },
  "image-dpi-calculator": {
    ko: [
      ["인쇄 크기와 픽셀 수의 관계","예상 인쇄 크기는 픽셀 수를 목표 PPI 값으로 나누어 계산합니다. 같은 이미지라도 목표 인쇄 크기를 크게 잡으면 인치당 픽셀 수가 낮아지고, 더 작은 크기로 인쇄하면 픽셀 밀도가 높아집니다."],
      ["인쇄소 제출 전 사양을 확인하세요","DPI 계산 결과만으로 인쇄 품질이 보장되지는 않습니다. 인쇄소가 요구하는 재단 여백, 색상 모드, 파일 형식, 실제 출력 크기와 해상도 기준을 별도로 확인하고 중요한 작업은 최종 시안이나 샘플 출력을 검토하세요."]
    ],
    en: [
      ["Understand the relationship between print size and pixels","Estimated print dimensions are calculated by dividing pixel dimensions by the target PPI value. The same image has fewer pixels per inch at a larger print size and more pixels per inch when printed smaller."],
      ["Check print-provider specifications before submitting","A DPI estimate alone cannot guarantee print quality. Confirm the provider's requirements for bleed, color mode, file format, final dimensions, and resolution. For important work, review a proof or sample output."]
    ]
  },
  "image-editor": {
    ko: [
      ["회전·반전·자르기 후 구도를 확인하세요","좌우 반전은 글자나 로고가 거꾸로 보이게 만들 수 있고, 자르기는 사진의 맥락이나 중요한 피사체를 제외할 수 있습니다. 편집 결과를 다운로드하기 전에 미리보기에서 방향, 텍스트, 주요 대상이 올바른지 확인하세요."],
      ["여러 편집본이 필요하면 원본에서 시작하세요","이미 편집한 결과를 다시 자르고 회전하는 과정을 반복하면 원하는 구도를 잃거나 이미지 품질 관리가 어려워질 수 있습니다. 서로 다른 용도의 편집본을 만들 때는 원본을 기준으로 각각 작업하고 파일 이름을 구분해 저장하세요."]
    ],
    en: [
      ["Check composition after rotating, flipping, or cropping","A horizontal flip can make text or logos appear backward, while cropping can remove context or an important subject. Before downloading, use the preview to check orientation, text, and the placement of key elements."],
      ["Start from the original when you need multiple edits","Repeatedly editing an already edited result can make it harder to preserve the intended composition and manage image quality. For different uses, create each version from the original and save the files with distinct names."]
    ]
  }
};

for (const [key, localized] of Object.entries(imageContentDepthSections) as [PageKey, Partial<Record<Lang, Array<[string, string]>>>][]) {
  for (const language of ["ko", "en"] as const) {
    const target = pages[key][language];
    const extra = localized[language];
    if (target && extra) target.sections.push(...extra);
  }
}

export const toolKeys: PageKey[] = ["image-converter","image-compressor","image-resizer","image-size-compare","image-dpi-calculator","image-editor","batch-converter","qr-code","calculator","loan-calculator","installment-calculator","unit-converter","time-calculator","text-tools","text-cleaner","pdf-tools"];

/** Troubleshooting FAQs based on the current tool implementation. */
const troubleshootingFaqs: typeof faqItems = {
  "image-converter": {
    ko: [
      {q:"이미지를 선택했는데 미리보기가 나타나지 않으면 어떻게 하나요?",a:"지원 형식인지 먼저 확인하세요. HEIC·HEIF 파일은 브라우저의 이미지 디코딩 지원 여부에 따라 열리지 않을 수 있습니다. 문제가 계속되면 JPG나 PNG로 변환한 파일을 사용해 보세요."},
      {q:"50MB가 넘는 이미지도 변환할 수 있나요?",a:"현재 이미지 변환 도구는 50MB를 초과하는 파일을 처리하지 않습니다. 이미지 크기나 해상도를 줄인 뒤 다시 선택해 주세요."},
      {q:"AVIF 변환을 실행할 수 없다는 메시지가 나오면 어떻게 하나요?",a:"AVIF 출력은 브라우저의 인코딩 지원 여부에 영향을 받습니다. 해당 형식을 지원하지 않는 환경에서는 WebP, PNG 또는 JPG를 선택해 변환해 보세요."}
    ],
    en: [
      {q:"What should I do if the image preview does not appear?",a:"First check that the file uses a supported format. HEIC and HEIF files may not open depending on the browser's image-decoding support. If the issue continues, try a JPG or PNG copy."},
      {q:"Can I convert an image larger than 50 MB?",a:"The image converter currently does not process files larger than 50 MB. Reduce the image dimensions or file size, then select it again."},
      {q:"What if AVIF conversion is reported as unsupported?",a:"AVIF output depends on the browser's encoding support. If it is unavailable in your environment, choose WebP, PNG, or JPG instead."}
    ]
  },
  "image-compressor": {
    ko: [
      {q:"이미지 압축이 실패하면 무엇을 확인해야 하나요?",a:"파일을 다시 선택해 시도하고, 큰 이미지라면 해상도나 파일 크기를 줄인 사본으로 테스트해 보세요. 브라우저 메모리가 부족할 수 있으므로 사용하지 않는 탭을 닫고 페이지를 새로 연 뒤 다시 시도할 수도 있습니다."}
    ],
    en: [
      {q:"What should I check if image compression fails?",a:"Select the file again and retry. For a large image, test a copy with smaller dimensions or file size. Browser memory may be limited, so close unused tabs, reload the page, and try again."}
    ]
  },
  "batch-converter": {
    ko: [
      {q:"30개보다 많은 파일을 선택하면 모두 변환되나요?",a:"아닙니다. 현재 도구는 지원되는 이미지 중 최대 30개까지만 처리합니다. 지원하지 않는 형식은 선택 목록에서 제외되므로, 원하는 파일이 포함됐는지 확인하고 30개 이하로 나누어 선택하세요."}
    ],
    en: [
      {q:"Will every file be converted if I select more than 30?",a:"No. The tool processes up to 30 supported images at a time. Unsupported formats are filtered out, so check that the intended files are included and split larger batches into groups of 30 or fewer."}
    ]
  },
  "image-editor": {
    ko: [
      {q:"자르기 작업에서 범위 오류가 발생하면 어떻게 수정하나요?",a:"X·Y 시작 좌표와 자르기 영역의 가로·세로 크기가 원본 이미지 경계를 벗어나지 않는지 확인하세요. 값을 줄이거나 시작 좌표를 조정해 전체 영역이 원본 안에 들어오도록 설정하면 됩니다."}
    ],
    en: [
      {q:"How do I fix a crop-area error?",a:"Check that the X and Y starting coordinates and the crop width and height stay within the source image boundaries. Reduce the dimensions or adjust the starting coordinates so the full crop area fits inside the original."}
    ]
  },
  "pdf-tools": {
    ko: [
      {q:"PDF 파일을 읽거나 합치는 작업이 실패하면 어떻게 하나요?",a:"선택한 파일이 정상적인 PDF인지 확인하고 다른 PDF 뷰어에서 열리는지 테스트하세요. 파일이 손상되었거나 비표준 방식으로 저장되었다면 원본 프로그램에서 새 PDF로 다시 저장한 뒤 시도해 보세요."}
    ],
    en: [
      {q:"What should I do if a PDF cannot be read or merged?",a:"Confirm that the selected file is a valid PDF and try opening it in another PDF viewer. If it is damaged or was saved in an unusual way, export or save a fresh PDF from the original application and try again."}
    ]
  }
};
for (const [key, localized] of Object.entries(troubleshootingFaqs) as [PageKey, Partial<Record<Lang, QAItem[]>>][]) {
  const target = faqItems[key] ?? {};
  for (const language of ["ko", "en"] as const) {
    const extra = localized[language];
    if (extra?.length) target[language] = [...(target[language] ?? []), ...extra];
  }
  faqItems[key] = target;
}

const extendedExamples: typeof usageExamples = {
  "qr-code": {ko:["이메일 QR 코드를 만들어 전단이나 명함에 넣고, 스캔했을 때 메일 작성 화면이 열리는지 확인할 수 있습니다.","매장 방문객용 Wi-Fi QR 코드를 만들되, 손님에게 공개해도 되는 별도 네트워크 정보를 사용하는 것이 좋습니다."],en:["Create an email QR code for a flyer or business card, then scan it to confirm that it opens the expected mail app.","Create a Wi-Fi QR code for visitors, preferably using a separate guest network intended for sharing."]},
  "calculator": {ko:["20,000원에 15% 할인을 적용해 할인액 3,000원과 최종 금액 17,000원을 확인할 수 있습니다.","원가 8,000원과 판매가 12,000원을 입력해 이익과 마진율, 원가 대비 인상률의 차이를 살펴볼 수 있습니다."],en:["Apply a 15% discount to 20,000 to check the 3,000 savings and 17,000 final price.","Enter a cost of 8,000 and a selling price of 12,000 to compare profit, margin, and markup."]},
  "loan-calculator": {ko:["원금 1,000만원, 연 4%, 1년 조건을 입력해 원리금균등 방식의 예상 월 납입액과 총 이자를 살펴볼 수 있습니다.","금리나 기간을 하나씩 바꿔 월 납입액과 총 이자가 어떻게 달라지는지 시나리오별로 비교할 수 있습니다."],en:["Enter a principal of 10,000,000, a 4% annual rate, and a one-year term to estimate equal monthly payments and total interest.","Change one rate or term at a time to compare how monthly payments and total interest respond."]},
  "installment-calculator": {ko:["100만원을 연 4%, 12개월 조건으로 입력해 예상 월 납입액과 총 이자를 확인할 수 있습니다.","같은 원금을 6개월과 12개월로 각각 계산해 월 부담과 전체 이자 차이를 비교할 수 있습니다."],en:["Enter 1,000,000 at 4% annually over 12 months to estimate monthly payments and total interest.","Compare the same principal over 6 and 12 months to see the difference in monthly cost and total interest."]},
  "unit-converter": {ko:["가구의 가로 길이를 120cm에서 인치로 바꿔 해외 쇼핑몰의 제품 규격과 비교할 수 있습니다.","실내 면적을 제곱미터와 평으로 각각 확인해 부동산 안내에 사용된 단위를 이해할 수 있습니다."],en:["Convert a 120 cm furniture width to inches when comparing dimensions on an international store.","Convert a room area between square meters and pyeong to understand property listings that use different units."]},
  "time-calculator": {ko:["22:30 시작, 01:00 종료, 휴식 30분을 입력해 실제 작업 시간이 2시간인지 확인할 수 있습니다.","회의 시작과 종료 시각을 입력해 소요 시간을 확인하고 일정 사이에 필요한 여유 시간을 계산할 수 있습니다."],en:["Enter 22:30 as the start, 01:00 as the end, and a 30-minute break to check a net duration of 2 hours.","Enter meeting start and end times to estimate duration and plan the gap before the next appointment."]},
  "text-tools": {ko:["한글 문장과 영문 문장을 함께 입력해 글자 수와 UTF-8 바이트 수가 어떻게 달라지는지 비교할 수 있습니다.","게시물 제목이나 소개 문구를 입력해 플랫폼에 붙여넣기 전에 길이를 점검할 수 있습니다."],en:["Enter Korean and English sentences together to compare character count with UTF-8 byte size.","Check the length of a post title or description before pasting it into a platform with a text limit."]},
  "text-cleaner": {ko:["웹페이지에서 복사한 목록에 섞인 빈 줄과 반복 줄을 정리한 뒤 항목 순서가 유지됐는지 확인할 수 있습니다.","스프레드시트에서 복사한 텍스트의 줄 앞뒤 공백을 제거하고 필요한 빈 줄은 남겨 문단 구조를 보존할 수 있습니다."],en:["Clean blank and repeated lines from a list copied from a web page, then verify that the item order remains intact.","Trim leading and trailing spaces from spreadsheet text while keeping intentional blank lines that preserve paragraph structure."]},
  "pdf-tools": {ko:["영수증이나 스캔한 JPG·PNG 여러 장을 한 PDF로 묶고 페이지 순서가 올바른지 확인할 수 있습니다.","긴 PDF에서 필요한 페이지 범위를 새 파일로 분리한 뒤 첫 페이지와 마지막 페이지가 의도한 범위인지 확인할 수 있습니다."],en:["Combine several JPG or PNG scans into one PDF and verify that the pages appear in the intended order.","Extract a needed page range into a new PDF and check that the first and last pages match the requested range."]}
};
Object.assign(usageExamples, extendedExamples);


/**
 * Additional practical guidance for the main tool pages.
 * Kept separate from the core page definitions so the existing content,
 * tool behavior, FAQ data, and shared page rendering remain unchanged.
 */
const contentDepthSections: Partial<Record<PageKey, Partial<Record<Lang, Array<[string, string]>>>>> = {
  "batch-converter": {
    ko: [
      ["여러 파일을 한 번에 처리할 때","일괄 변환은 같은 출력 형식과 품질 설정을 여러 이미지에 적용할 때 유용합니다. 서로 다른 목적의 이미지가 섞여 있다면 변환 전에 파일을 목적별로 나누고, 결과 목록에서 각 파일의 성공 여부를 확인하세요."],
      ["파일 선택과 결과 관리","현재 한 번에 최대 30개의 지원 이미지 파일을 선택할 수 있습니다. 파일 수가 많거나 원본 크기가 큰 경우 기기 메모리와 브라우저 성능에 따라 처리 시간이 달라질 수 있으므로, 문제가 생기면 파일 수를 줄여 나누어 처리하세요."]
    ],
    en: [
      ["Working with multiple files","Batch conversion is useful when several images need the same output format and quality setting. If the images serve different purposes, group them before conversion and review the status of every result."],
      ["Selecting files and managing results","You can select up to 30 supported image files in one batch. Processing time can vary with device memory, browser performance, and source file size. If a batch is difficult to process, split it into smaller groups."]
    ]
  },
  "qr-code": {
    ko: [
      ["QR 유형에 맞는 정보 입력","웹 주소는 오타나 불필요한 공백이 없는지 확인하고, 이메일·전화번호는 실제 연결할 연락처를 입력하세요. Wi-Fi QR에는 네트워크 이름과 보안 정보가 포함될 수 있으므로 공개용으로 만들 때는 개인용 네트워크 대신 게스트 네트워크를 사용하는 편이 안전합니다."],
      ["화면과 인쇄물에서 읽히는지 확인","QR 코드는 생성 직후 화면에서 보이는 것만으로 충분하지 않습니다. 다운로드한 이미지를 실제 게시 크기로 표시하거나 인쇄한 뒤 여러 기기에서 스캔해 보세요. 코드 주변의 여백을 자르지 말고 배경과 코드의 명암 대비를 유지하세요."]
    ],
    en: [
      ["Enter information for the right QR type","Check URLs for typos and extra spaces, and make sure email addresses or phone numbers point to the intended contact. A Wi-Fi QR code can contain network credentials, so a guest network is safer than sharing details for a personal network."],
      ["Test screen and print readability","Seeing a generated QR code on screen is not enough. Test the downloaded image at its intended display or print size, preferably with more than one device. Keep the clear margin around the code and maintain strong contrast with its background."]
    ]
  },
  "calculator": {
    ko: [
      ["계산 전에 기준값을 먼저 정하세요","할인·비율·마진 계산은 어떤 값을 기준으로 삼는지에 따라 해석이 달라집니다. 할인율은 원래 가격을 기준으로 하고, 마진율은 판매가를 기준으로 하며, 인상률은 원가를 기준으로 합니다. 입력값의 단위와 세금 포함 여부도 먼저 확인하세요."],
      ["결과를 실제 거래에 적용할 때","계산 결과는 입력한 숫자와 선택한 계산 방식에 따른 참고값입니다. 반올림, 부가세, 배송비, 쿠폰 중복, 플랫폼 수수료 등 실제 거래 조건이 추가되면 최종 금액이 달라질 수 있으므로 결제·정산 전 해당 서비스의 조건을 확인하세요."]
    ],
    en: [
      ["Set the reference value before calculating","Discount, percentage, and margin calculations depend on which value is used as the reference. A discount is based on the original price, margin is based on the selling price, and markup is based on cost. Check units and whether tax is included before entering values."],
      ["Applying a result to a real transaction","The result is a reference based on the numbers and calculation method entered. Rounding, VAT, shipping, combined coupons, and platform fees can change the final amount, so review the applicable terms before payment or settlement."]
    ]
  },
  "loan-calculator": {
    ko: [
      ["월 납입액과 총이자를 함께 비교하세요","대출 기간을 늘리면 월 납입액은 낮아질 수 있지만 전체 기간에 걸쳐 부담하는 이자는 커질 수 있습니다. 금리와 기간을 한 번에 여러 개 바꾸기보다 한 항목씩 조정해 월 납입액과 총 상환액의 변화를 비교하세요."],
      ["계산에 포함되지 않을 수 있는 비용","계산값은 입력한 원금·연이율·기간을 바탕으로 한 추정치이며 금융기관의 실제 상환 일정과 일치한다고 보장하지 않습니다. 우대금리 조건, 보증료, 인지세, 기타 수수료, 금리 변동 및 중도상환 비용은 별도로 확인해야 합니다."]
    ],
    en: [
      ["Compare the monthly payment with total interest","A longer loan term may reduce the monthly payment while increasing the total interest paid over time. Change one input at a time and compare the monthly payment with the overall repayment amount."],
      ["Costs that may not be included","The estimate is based on the principal, annual rate, and term entered; it is not guaranteed to match a lender's schedule. Check eligibility conditions for promotional rates, guarantee fees, taxes, other charges, rate changes, and early-repayment costs separately."]
    ]
  },
  "installment-calculator": {
    ko: [
      ["기간별 월 부담과 전체 비용 비교","같은 구매 금액이라도 할부 개월 수와 적용 금리에 따라 월 납입액과 전체 이자가 달라집니다. 짧은 기간과 긴 기간을 각각 계산해 매월 감당할 금액뿐 아니라 최종적으로 지불할 총액도 함께 비교하세요."],
      ["무이자·부분 무이자 조건 확인","계산기에 0%를 입력한 결과는 이자를 단순 제외한 추정값입니다. 실제 카드 할부 행사에는 적용 대상 가맹점, 특정 개월 수, 수수료 부담 회차 등 별도 조건이 있을 수 있으므로 결제 단계에서 카드사와 판매자의 안내를 확인하세요."]
    ],
    en: [
      ["Compare monthly affordability and total cost","The same purchase amount can produce different monthly payments and total interest depending on the term and rate. Compare shorter and longer terms, considering both the monthly amount and the final total paid."],
      ["Check interest-free and partial-interest promotions","A 0% result is a simple estimate that excludes interest. Actual card promotions may depend on eligible merchants, selected terms, or which installments carry fees. Review the issuer's and seller's conditions at checkout."]
    ]
  },
  "unit-converter": {
    ko: [
      ["단위 체계를 확인하고 비교하세요","같은 이름처럼 보이는 단위라도 국가·산업·제품 분야에 따라 표기 관행이 다를 수 있습니다. 해외 쇼핑의 제품 치수, 조리법의 부피, 부동산 면적처럼 다른 기준을 비교할 때는 원래 단위와 변환 결과를 함께 확인하세요."],
      ["데이터 용량과 반올림에 유의하세요","데이터 단위는 1000 기준과 1024 기준이 혼용될 수 있습니다. 이 도구의 데이터 변환 결과는 안내된 계산 기준에 따른 값이며, 저장장치나 통신 서비스가 표시하는 수치와 다를 수 있습니다. 소수점 반올림으로 작은 차이가 생길 수도 있습니다."]
    ],
    en: [
      ["Check the measurement convention","Similar unit labels can follow different conventions across countries, industries, or product categories. When comparing international product dimensions, recipe quantities, or property areas, keep the original unit visible alongside the converted value."],
      ["Understand data-size conventions and rounding","Data units may use either decimal 1,000-based or binary 1,024-based steps. This tool follows the convention described in its guide, which may differ from figures shown by storage manufacturers or network providers. Decimal rounding can also create small differences."]
    ]
  },
  "time-calculator": {
    ko: [
      ["자정을 넘는 일정과 휴식 시간","종료 시각이 시작 시각보다 이른 경우 다음 날 종료되는 일정으로 계산할 수 있습니다. 야간 근무나 장시간 작업은 시작일과 종료일을 별도로 기록해 두고, 휴식 시간을 입력했다면 실제 휴식이 전체 구간 안에 포함되는지 확인하세요."],
      ["근태·급여 계산에는 별도 기준이 필요합니다","단순 시간 차이는 출퇴근 기록이나 일정 계획에 참고할 수 있지만, 법정 근로시간·연장근로·야간수당·휴일수당 계산에는 고용 형태와 지역 법령, 사업장 규정이 영향을 줍니다. 급여 산정에는 공식 근태 기록과 적용 기준을 확인하세요."]
    ],
    en: [
      ["Overnight schedules and breaks","If the end time is earlier than the start time, the interval can be treated as ending the following day. For overnight work or long tasks, record the actual start and end dates separately and make sure any break entered falls within the interval."],
      ["Timekeeping and payroll need additional rules","A simple duration can help with scheduling or reviewing a time interval, but legal working hours, overtime, night premiums, and holiday pay depend on employment terms and local rules. Use official time records and applicable policies for payroll."]
    ]
  },
  "text-tools": {
    ko: [
      ["글자 수 제한이 있는 곳에 붙여넣기 전","게시물 제목, 소개 문구, 신청서 답변처럼 길이 제한이 있는 텍스트는 입력 후 글자 수와 UTF-8 바이트 수를 각각 확인하세요. 서비스마다 공백·줄바꿈·이모지를 세는 방식이 다르므로 최종 입력란에서 표시되는 제한도 확인하는 것이 안전합니다."],
      ["문자 수와 사람이 인식하는 글자 수의 차이","일부 이모지나 결합 문자는 화면에서 한 글자처럼 보여도 내부 문자열에서는 여러 코드 단위로 표현될 수 있습니다. 따라서 도구의 문자 수와 특정 플랫폼의 글자 수가 다를 수 있으며, 엄격한 제한이 있는 경우 대상 플랫폼에서 최종 확인하세요."]
    ],
    en: [
      ["Before pasting into a field with a length limit","For post titles, descriptions, or application responses, check both character count and UTF-8 byte size. Services differ in how they count spaces, line breaks, and emoji, so also review the limit shown in the destination field."],
      ["String length is not always the same as perceived characters","Some emoji and combining characters look like one symbol but are represented by multiple code units internally. The tool's count may therefore differ from a platform's count. Verify the final text in the destination service when the limit is strict."]
    ]
  },
  "text-cleaner": {
    ko: [
      ["정리 옵션은 원문 복사본으로 시험하세요","공백이나 빈 줄을 제거하면 문단 간격, 목록 구조, 코드 들여쓰기처럼 의미가 있는 서식도 달라질 수 있습니다. 중요한 문서는 원본을 보관하고, 일부 문단에 먼저 적용해 결과가 의도와 맞는지 확인한 뒤 전체 텍스트를 정리하세요."],
      ["정리 후 확인할 항목","중복 줄 제거 후에는 서로 다른 항목이 우연히 같은 문장으로 처리되지 않았는지 확인하세요. 복사한 텍스트에 표·코드·주소·번호 목록이 포함되어 있다면 줄 순서와 구분 기호가 유지됐는지 살펴보고 필요한 부분을 직접 수정하세요."]
    ],
    en: [
      ["Test cleanup options on a copy","Removing spaces or blank lines can also change meaningful formatting, such as paragraph spacing, list structure, or code indentation. Keep the original and test the options on a small section before cleaning the full text."],
      ["Review the result after cleaning","After removing duplicate lines, make sure distinct items were not unintentionally treated as identical. If the copied text contains tables, code, URLs, or numbered lists, check that line order and separators remain correct."]
    ]
  },
  "pdf-tools": {
    ko: [
      ["문서 목적에 맞게 PDF 결과 확인","이미지를 PDF로 만들거나 여러 문서를 병합한 뒤에는 페이지 수, 순서, 방향, 잘림 여부를 확인하세요. 스캔 이미지를 PDF로 묶을 때는 글자가 읽히는지 확대해 보고, 제출용 문서라면 제출처가 요구하는 페이지 크기와 파일 용량도 확인하세요."],
      ["원본과 민감한 문서 관리","페이지 삭제·분할·재정렬은 새 결과 파일을 만드는 작업이므로 원본을 별도로 보관하세요. 브라우저에서 처리되는 기능이라도 공유 기기에서는 다운로드 폴더와 최근 파일 목록에 문서가 남을 수 있으므로 작업 후 기기 사용 환경을 확인하세요."]
    ],
    en: [
      ["Review the PDF for its intended purpose","After creating a PDF from images or merging documents, check the page count, order, orientation, and cropping. Zoom in to confirm that scanned text is readable, and check page-size and file-size requirements when submitting a document."],
      ["Manage originals and sensitive documents","Page deletion, splitting, and reordering create a new result file, so keep the original separately. Even when a feature runs in the browser, downloaded documents may remain in the Downloads folder or recent-file lists on a shared device."]
    ]
  }
};

for (const [key, localized] of Object.entries(contentDepthSections) as [PageKey, Partial<Record<Lang, Array<[string, string]>>>][]) {
  for (const language of ["ko", "en"] as const) {
    const target = pages[key][language];
    const extra = localized[language];
    if (target && extra) target.sections.push(...extra);
  }
}


/** Extra practical guidance for the remaining image tools, in both languages. */
const imageContentDepthSections: Partial<Record<PageKey, Partial<Record<Lang, Array<[string, string]>>>>> = {
  "image-converter": {
    ko: [
      ["투명도와 사진 품질을 고려한 형식 선택","JPG는 투명 배경을 지원하지 않으므로 투명한 로고를 JPG로 바꾸면 배경이 단색으로 채워질 수 있습니다. 사진은 WebP나 AVIF를 비교해 보고, 호환성이 중요한 문서나 서비스에서는 요구하는 형식을 우선 선택하세요."],
      ["원본과 변환 결과를 함께 보관하세요","변환은 색상 프로파일, 메타데이터, 애니메이션 지원 등에 영향을 줄 수 있습니다. 중요한 사진이나 디자인 파일은 원본을 보관하고, 결과 파일을 실제 사용할 서비스에 올리기 전에 열어 색상과 투명도가 의도대로 유지됐는지 확인하세요."]
    ],
    en: [
      ["Choose a format based on transparency and image content","JPG does not support transparent backgrounds, so converting a transparent logo to JPG may replace transparency with a solid background. Compare WebP or AVIF for photos, and use the format required by the destination service when compatibility is important."],
      ["Keep the original alongside the converted file","Conversion can affect color profiles, metadata, and animation support. Keep the source for important photos or design assets, and open the result before uploading it to confirm that colors and transparency look as expected."]
    ]
  },
  "image-compressor": {
    ko: [
      ["이미지 종류에 따라 압축 품질을 다르게 선택하세요","풍경이나 인물 사진은 중간 품질에서도 자연스럽게 보일 수 있지만, 작은 글씨가 있는 캡처 화면이나 선이 많은 도표는 압축 흔적이 더 쉽게 드러납니다. 같은 파일을 여러 품질로 시험하고 실제 표시 크기에서 비교하세요."],
      ["압축률보다 최종 사용 조건을 우선하세요","웹 업로드 제한이 있다면 결과 파일의 실제 용량을 확인하고, 이메일이나 문서에 첨부한다면 수신자가 읽을 수 있는 선명도를 유지하세요. 반복해서 압축하면 화질이 더 저하될 수 있으므로 가능하면 매번 원본에서 새 결과를 만드세요."]
    ],
    en: [
      ["Choose compression quality for the type of image","A landscape or portrait may look natural at a medium setting, while screenshots with small text and diagrams with fine lines reveal compression artifacts more easily. Test more than one quality level and compare at the size people will actually view."],
      ["Prioritize the final use, not just the compression ratio","If a website has an upload limit, check the result's actual file size. For email or documents, preserve enough clarity for the recipient to read the image. Repeated compression can reduce quality, so create each new version from the original when possible."]
    ]
  },
  "image-resizer": {
    ko: [
      ["화면 표시 크기와 픽셀 크기를 구분하세요","웹페이지에서 이미지가 표시되는 CSS 크기와 파일 자체의 픽셀 크기는 다를 수 있습니다. 고해상도 화면에서는 표시 크기보다 큰 픽셀 이미지가 필요할 수 있으므로, 게시 위치와 기기 환경을 고려해 목표 크기를 정하세요."],
      ["확대와 축소 결과를 각각 확인하세요","축소는 불필요한 픽셀을 줄이는 데 유용하지만, 확대는 원본에 없던 세부 정보를 복원하지 못합니다. 작은 원본을 크게 확대해야 한다면 선명도 저하를 예상하고, 가능하면 더 큰 원본을 사용하세요."]
    ],
    en: [
      ["Distinguish display size from pixel dimensions","The CSS size at which an image appears on a webpage can differ from the image file's pixel dimensions. High-density screens may need more pixels than the displayed CSS size, so choose target dimensions with the destination and devices in mind."],
      ["Review enlargements and reductions separately","Downsizing can remove unnecessary pixels, but enlarging cannot restore detail that was not present in the source. If a small original must be enlarged, expect some loss of sharpness and use a larger source when available."]
    ]
  },
  "image-size-compare": {
    ko: [
      ["용량 차이와 시각적 품질은 별개입니다","파일 크기가 작아졌다는 사실만으로 이미지가 더 좋아졌다고 판단할 수는 없습니다. 비교하는 두 파일의 픽셀 크기와 실제 보이는 품질을 함께 확인하고, 글자·경계·질감처럼 중요한 부분을 확대해 살펴보세요."],
      ["비교 결과를 기록할 때","압축이나 변환 설정을 평가한다면 원본 파일, 출력 형식, 픽셀 크기, 설정값을 함께 기록하세요. 같은 조건으로 비교해야 어떤 설정이 용량을 줄였는지 나중에도 재현하고 판단하기 쉽습니다."]
    ],
    en: [
      ["File size and visual quality are different measures","A smaller file is not automatically a better image. Compare pixel dimensions and visible quality as well as file size, zooming in on important details such as text, edges, and textures."],
      ["Record the conditions when comparing results","When evaluating compression or conversion settings, note the source file, output format, pixel dimensions, and settings used. Consistent conditions make it easier to reproduce the comparison and identify which setting reduced the file size."]
    ]
  },
  "image-dpi-calculator": {
    ko: [
      ["인쇄 크기와 픽셀 수의 관계","예상 인쇄 크기는 픽셀 수를 목표 PPI 값으로 나누어 계산합니다. 같은 이미지라도 목표 인쇄 크기를 크게 잡으면 인치당 픽셀 수가 낮아지고, 더 작은 크기로 인쇄하면 픽셀 밀도가 높아집니다."],
      ["인쇄소 제출 전 사양을 확인하세요","DPI 계산 결과만으로 인쇄 품질이 보장되지는 않습니다. 인쇄소가 요구하는 재단 여백, 색상 모드, 파일 형식, 실제 출력 크기와 해상도 기준을 별도로 확인하고 중요한 작업은 최종 시안이나 샘플 출력을 검토하세요."]
    ],
    en: [
      ["Understand the relationship between print size and pixels","Estimated print dimensions are calculated by dividing pixel dimensions by the target PPI value. The same image has fewer pixels per inch at a larger print size and more pixels per inch when printed smaller."],
      ["Check print-provider specifications before submitting","A DPI estimate alone cannot guarantee print quality. Confirm the provider's requirements for bleed, color mode, file format, final dimensions, and resolution. For important work, review a proof or sample output."]
    ]
  },
  "image-editor": {
    ko: [
      ["회전·반전·자르기 후 구도를 확인하세요","좌우 반전은 글자나 로고가 거꾸로 보이게 만들 수 있고, 자르기는 사진의 맥락이나 중요한 피사체를 제외할 수 있습니다. 편집 결과를 다운로드하기 전에 미리보기에서 방향, 텍스트, 주요 대상이 올바른지 확인하세요."],
      ["여러 편집본이 필요하면 원본에서 시작하세요","이미 편집한 결과를 다시 자르고 회전하는 과정을 반복하면 원하는 구도를 잃거나 이미지 품질 관리가 어려워질 수 있습니다. 서로 다른 용도의 편집본을 만들 때는 원본을 기준으로 각각 작업하고 파일 이름을 구분해 저장하세요."]
    ],
    en: [
      ["Check composition after rotating, flipping, or cropping","A horizontal flip can make text or logos appear backward, while cropping can remove context or an important subject. Before downloading, use the preview to check orientation, text, and the placement of key elements."],
      ["Start from the original when you need multiple edits","Repeatedly editing an already edited result can make it harder to preserve the intended composition and manage image quality. For different uses, create each version from the original and save the files with distinct names."]
    ]
  }
};

for (const [key, localized] of Object.entries(imageContentDepthSections) as [PageKey, Partial<Record<Lang, Array<[string, string]>>>][]) {
  for (const language of ["ko", "en"] as const) {
    const target = pages[key][language];
    const extra = localized[language];
    if (target && extra) target.sections.push(...extra);
  }
}

export const toolKeys: PageKey[] = ["image-converter","image-compressor","image-resizer","image-size-compare","image-dpi-calculator","image-editor","batch-converter","qr-code","calculator","loan-calculator","installment-calculator","unit-converter","time-calculator","text-tools","text-cleaner","pdf-tools"];

export function getSEOPageMetadata(page: PageKey, language: Lang) {
  const data = pages[page][language] ?? pages[page].en!;
  const faq = faqItems[page]?.[language] ?? faqItems[page]?.en ?? [];
  return { title: data.title, description: data.description, heading: data.heading, faq };
}

export function getSEOPage(pathname: string): PageKey | null {
  const path=pathname.replace(/\/$/,"")||"/";
  if(path==="/") return null;
  const key=path.slice(1) as PageKey;
  return pages[key] ? key : null;
}

