import { ArrowLeft, ArrowRight, Calculator, FileText, Image as ImageIcon, Mail, QrCode, ShieldCheck, Type, Ruler, Clock } from "lucide-react";
import { useEffect } from "react";
import type { Language } from "@/i18n/languages";
import LanguageSelector from "@/components/LanguageSelector";
import { useI18n } from "@/i18n/I18nContext";

type PageKey =
  | "image-converter" | "image-compressor" | "image-resizer" | "image-size-compare" | "image-dpi-calculator" | "image-editor" | "batch-converter"
  | "qr-code" | "calculator" | "loan-calculator" | "installment-calculator" | "unit-converter" | "time-calculator"
  | "text-tools" | "text-cleaner" | "pdf-tools" | "about" | "privacy" | "terms" | "contact";

type Lang = Language;
type PageData = {
  title: string; description: string; heading: string; intro: string;
  icon: typeof ImageIcon;
  sections: Array<[string, string]>;
};

const pages: Record<PageKey, Partial<Record<Lang, PageData>>> = {
  "image-converter": {
    ko:{title:"이미지 변환 무료 도구 | JPG PNG WebP AVIF",description:"JPG, PNG, WebP, HEIC/HEIF 이미지를 JPG, PNG, WebP, AVIF 형식으로 변환하는 무료 브라우저 기반 도구입니다.",heading:"이미지 변환",intro:"JPG, PNG, WebP, HEIC/HEIF 이미지를 JPG, PNG, WebP, AVIF 형식으로 변환할 수 있습니다. 별도 프로그램 설치 없이 브라우저에서 사용할 수 있으며 지원되는 변환 과정은 브라우저에서 처리됩니다.",icon:ImageIcon,sections:[["어떤 경우에 사용하나요?","웹사이트에 올릴 이미지 형식을 바꾸거나 특정 프로그램에서 필요한 형식으로 변환할 때 사용할 수 있습니다."],["사용 방법","메인 화면에서 이미지 도구와 이미지 변환을 선택하고 파일을 추가한 뒤 원하는 출력 형식을 지정하여 변환하세요."],["지원 형식과 주의사항","입력은 JPG/JPEG, PNG, WebP, HEIC/HEIF를 지원하며 출력은 JPG, PNG, WebP, AVIF를 지원합니다. 투명 배경이나 압축 방식이 다른 형식은 변환 후 결과를 확인하세요."],["파일 처리","이미지 변환은 브라우저에서 처리하도록 설계되어 있으며 변환을 위해 이미지 파일을 외부 서버에 업로드하지 않습니다."]]},
    en:{title:"Free Image Converter | JPG PNG WebP AVIF",description:"Convert JPG, PNG, WebP, and HEIC/HEIF images to JPG, PNG, WebP, or AVIF in your browser.",heading:"Image Converter",intro:"Convert JPG, PNG, WebP, and HEIC/HEIF images to JPG, PNG, WebP, or AVIF without installing software. Supported conversion is designed to run locally in the browser.",icon:ImageIcon,sections:[["When to use it","Use it when you need a different image format for a website, document, or application."],["How to use it","Choose Image Tools and Convert Image on the home page, select a supported input file and output format, then run the conversion."],["Supported formats and notes","Supported inputs are JPG/JPEG, PNG, WebP, and HEIC/HEIF. Supported outputs are JPG, PNG, WebP, and AVIF. Check transparency and image quality after conversion when they matter."],["File processing","Image conversion is designed to run in your browser. Image files are not uploaded to an external server for conversion."]]}
  },
  "image-compressor": {
    ko:{title:"이미지 용량 줄이기 무료 도구 | 온라인 이미지 압축",description:"이미지 파일 용량을 줄이는 무료 브라우저 기반 이미지 압축 도구입니다.",heading:"이미지 압축",intro:"사진이나 이미지의 가로·세로 크기는 유지하면서 파일 용량을 줄이고 싶을 때 사용할 수 있습니다.",icon:ImageIcon,sections:[["언제 사용하나요?","웹사이트, 이메일, 문서 첨부처럼 파일 크기 제한이 있는 경우 이미지 용량을 줄이면 편리합니다."],["사용 방법","이미지 도구에서 이미지 압축을 선택하고 파일을 업로드한 뒤 압축 결과를 확인하고 다운로드하세요."],["화질과 용량","용량을 더 크게 줄일수록 이미지 품질에 영향을 줄 수 있습니다. 중요한 이미지는 원본을 별도로 보관하세요."],["파일 처리","지원되는 이미지 처리는 브라우저에서 수행되며 변환을 위해 이미지 파일을 외부 서버에 업로드하지 않습니다."]]},
    en:{title:"Free Image Compressor | Reduce Image File Size",description:"Reduce image file size with a free browser-based image compression tool.",heading:"Image Compressor",intro:"Reduce the file size of photos and images while keeping their original dimensions.",icon:ImageIcon,sections:[["When to use it","Useful for websites, email attachments, and documents with file-size limits."],["How to use it","Choose Image Tools and Compress Image, upload a file, review the result, and download it."],["Quality and size","Stronger compression can affect image quality. Keep the original file when the image is important."],["File processing","Supported image processing runs in the browser and does not upload the image to an external server."]]}
  },
  "image-resizer": {
    ko:{title:"이미지 크기 조절 무료 도구 | 사진 가로 세로 변경",description:"사진과 이미지의 가로·세로 크기를 간편하게 조절하는 무료 온라인 도구입니다.",heading:"이미지 크기 조절",intro:"프로필 이미지, 문서, 웹사이트처럼 특정 픽셀 크기가 필요한 경우 이미지 크기를 조절할 수 있습니다.",icon:ImageIcon,sections:[["왜 크기를 조절하나요?","필요한 픽셀 크기로 줄이면 웹이나 문서에서 활용하기 편리하고 불필요하게 큰 파일을 줄이는 데 도움이 됩니다."],["사용 방법","이미지 도구에서 크기 조정을 선택하고 파일을 업로드한 뒤 원하는 가로·세로 크기를 설정하세요."],["비율 유지","사진이 찌그러지는 것을 줄이려면 특별한 목적이 없는 경우 원본 가로세로 비율을 유지하세요."],["브라우저 처리","이미지 크기 조절은 브라우저에서 처리되도록 설계되어 있습니다."]]},
    en:{title:"Free Image Resizer | Change Image Dimensions",description:"Resize photos and images by width and height with a free browser-based tool.",heading:"Image Resizer",intro:"Resize images when a specific pixel width or height is needed for profiles, documents, or websites.",icon:ImageIcon,sections:[["Why resize images?","A suitable pixel size can make images easier to use on websites and documents and can avoid unnecessarily large files."],["How to use it","Choose Image Tools and Resize Image, upload a file, and set the desired width and height."],["Keep the aspect ratio","To avoid distortion, keep the original aspect ratio unless you have a specific reason not to."],["Browser processing","Image resizing is designed to run directly in your browser."]]}
  },
  "image-size-compare": {
    ko:{title:"이미지 용량 비교 무료 | 두 이미지 파일 크기 비교",description:"두 이미지의 파일 용량과 크기 차이를 브라우저에서 비교하는 무료 도구입니다.",heading:"이미지 용량 비교",intro:"두 이미지 파일의 용량과 형식을 한눈에 비교하고 어느 파일이 더 큰지 확인할 수 있습니다.",icon:ImageIcon,sections:[["무엇을 비교하나요?","두 이미지의 파일 크기와 형식, 용량 차이 및 이미지 1 대비 이미지 2의 변화율을 확인할 수 있습니다."],["언제 유용한가요?","이미지 압축 전후, 형식 변환 전후 또는 서로 다른 이미지 파일의 용량을 비교할 때 활용할 수 있습니다."],["사용 방법","이미지 도구에서 용량 비교를 선택하고 비교할 두 파일을 지정하면 결과가 표시됩니다."],["파일 처리","비교 기능은 브라우저에서 파일 정보를 읽어 처리하며 이미지 파일을 외부 서버에 업로드하지 않습니다."]]},
    en:{title:"Image Size Comparison Tool | Compare Two Image Files",description:"Compare two image file sizes and formats, including the percentage change from the first image to the second.",heading:"Image Size Comparison",intro:"Compare two image files side by side to see their file sizes, formats, and size difference.",icon:ImageIcon,sections:[["What is compared?","The tool shows each file size and format, plus the absolute difference and the percentage change from Image 1 to Image 2. A negative value means Image 2 is smaller."],["When is it useful?","Use it to compare images before and after compression or format conversion, or to compare alternative files."],["How to use it","Choose Image Tools and Size Compare, then select the two image files."],["File processing","The comparison reads file information in your browser and does not upload image files to an external server."]]}
  },
  "image-dpi-calculator": {
    ko:{title:"DPI 계산기 무료 | 이미지 인쇄 크기 계산",description:"이미지 픽셀 크기와 DPI를 기준으로 예상 인쇄 크기를 계산하는 무료 도구입니다.",heading:"이미지 DPI 계산기",intro:"이미지의 가로·세로 픽셀과 DPI를 입력하면 예상 인쇄 크기를 인치와 센티미터로 확인할 수 있습니다.",icon:Ruler,sections:[["DPI란?","DPI는 인쇄에서 이미지의 픽셀 정보가 일정한 물리적 크기에 얼마나 배치되는지를 나타내는 값으로 사용됩니다."],["사용 방법","가로·세로 픽셀과 목표 DPI를 입력하면 예상 인쇄 크기가 계산됩니다."],["인쇄 전 확인","실제 출력 크기는 프린터, 용지, 여백과 출력 설정에 따라 달라질 수 있으므로 최종 인쇄 설정을 함께 확인하세요."],["계산 목적","이 도구의 결과는 인쇄 크기를 가늠하기 위한 참고값입니다. 중요한 출력물은 실제 출력 조건을 확인하세요."]]},
    en:{title:"DPI Calculator | Estimate Image Print Size",description:"Estimate image print size from pixel dimensions and DPI with a free browser-based calculator.",heading:"Image DPI Calculator",intro:"Enter image width, height, and DPI to estimate the physical print size in inches and centimeters.",icon:Ruler,sections:[["What is DPI?","DPI is commonly used in printing to describe how image information is placed across a physical output size."],["How to use it","Enter the pixel width, pixel height, and target DPI to calculate an estimated print size."],["Before printing","Actual output size can vary with the printer, paper, margins, and print settings, so check the final settings."],["Use as an estimate","The result is a reference for estimating print dimensions. Verify important print jobs against their actual output conditions."]]}
  },

  "image-editor": {
    ko:{title:"온라인 이미지 편집기 무료 | 사진 회전 반전 자르기",description:"브라우저에서 사진을 90도 회전하고 좌우·상하 반전하거나 원하는 픽셀 영역을 잘라 저장하는 무료 이미지 편집 도구입니다.",heading:"이미지 편집기",intro:"별도 편집 프로그램을 설치하지 않고 사진의 방향을 바로잡거나 거울처럼 뒤집고, 필요한 부분만 잘라낼 수 있습니다. 미리보기에서 편집 상태를 확인한 다음 결과를 다운로드하세요.",icon:ImageIcon,sections:[["지원하는 편집 기능","이미지를 시계 방향 90도 회전하거나 반대 방향으로 돌릴 수 있습니다. 좌우 반전과 상하 반전을 각각 적용할 수 있고, 자르기 설정에서는 X·Y 시작 위치와 가로·세로 픽셀 값을 지정합니다."],["이미지 자르기","자르기 영역은 원본 이미지의 픽셀 좌표를 기준으로 지정합니다. X와 Y는 시작 위치, 가로와 세로는 잘라낼 영역의 크기입니다. 자르기 범위가 원본 이미지 밖으로 나가지 않도록 입력하세요."],["사용 방법","메인 화면의 이미지 도구에서 이미지 편집을 선택하고 JPG, PNG, WebP 또는 지원되는 HEIC·HEIF 이미지를 추가하세요. 회전·반전·자르기를 설정하고 편집 적용하기를 누른 뒤 미리보기 결과를 다운로드합니다."],["결과 확인과 원본 보관","편집을 적용하기 전에 미리보기에서 방향과 잘라낼 영역을 확인하세요. 편집 결과가 원본을 대체하지는 않지만, 중요한 사진은 원본 파일도 별도로 보관하는 것이 좋습니다."],["파일 처리","이미지 편집은 브라우저에서 처리하도록 설계되어 있으며 편집을 위해 이미지 파일을 외부 서버에 업로드하지 않습니다."]]},
    en:{title:"Free Online Image Editor | Rotate Flip and Crop Photos",description:"Rotate photos by 90 degrees, flip them horizontally or vertically, and crop a pixel area in your browser with this free image editor.",heading:"Image Editor",intro:"Correct a photo's orientation, mirror it, or crop the part you need without installing desktop editing software. Preview the changes before downloading the edited image.",icon:ImageIcon,sections:[["Editing tools","Rotate an image 90 degrees clockwise or in the opposite direction. Apply horizontal and vertical flips independently. Crop by entering the X and Y starting coordinates and the crop width and height in pixels."],["Cropping an image","The crop area uses pixel coordinates from the original image. X and Y define the starting point; width and height define the area to keep. Keep the crop rectangle within the original image boundaries."],["How to use it","Choose Image Tools and Edit Image on the home page, then add a JPG, PNG, WebP, or supported HEIC/HEIF image. Set the rotation, flip, or crop options, apply the edits, review the preview, and download the result."],["Review and keep the original","Check the preview for orientation and crop boundaries before applying the edit. The edited download does not replace your original file, but keeping a separate original copy is still recommended for important photos."],["File processing","Image editing is designed to run in your browser. The image is not uploaded to an external server for editing."]]}
  },
  "batch-converter": {
    ko:{title:"이미지 일괄 변환 무료 | 여러 사진 한 번에 변환",description:"JPG, PNG, WebP, HEIC·HEIF 이미지 최대 30개를 한 번에 JPG, PNG, WebP 또는 AVIF로 변환하는 무료 브라우저 도구입니다.",heading:"이미지 일괄 변환",intro:"여러 장의 사진을 하나씩 반복해서 변환하는 대신 최대 30개 파일을 선택해 같은 출력 형식과 품질 설정으로 처리할 수 있습니다. 파일별 변환 결과를 확인하고 필요한 이미지를 각각 다운로드하세요.",icon:ImageIcon,sections:[["한 번에 최대 30개 파일","지원되는 JPG·JPEG, PNG, WebP, HEIC·HEIF 이미지를 여러 개 선택할 수 있으며 선택 목록은 최대 30개로 제한됩니다. 지원되지 않는 형식은 변환 대상에서 제외됩니다."],["출력 형식과 품질","출력 형식은 JPG, PNG, WebP, AVIF 중에서 선택합니다. 품질 설정은 50%, 70%, 80%, 90%, 100%이며 이미지 내용과 출력 형식에 따라 실제 파일 크기와 화질은 달라집니다."],["사용 방법","메인 화면에서 이미지 도구의 일괄 변환을 선택하고 여러 이미지 파일을 추가하세요. 출력 형식과 품질을 정한 다음 일괄 변환 시작을 누릅니다. 변환이 끝나면 파일별 다운로드 버튼으로 결과를 저장할 수 있습니다."],["파일별 결과 확인","일괄 변환은 파일을 차례로 처리하며 각 파일의 성공 또는 실패 상태를 표시합니다. 실패한 파일이 있으면 해당 파일만 다시 확인하고, 다운로드한 결과가 필요한 형식과 화질인지 열어서 확인하세요."],["파일 처리","일괄 변환은 브라우저에서 순차적으로 처리하도록 설계되어 있으며 이미지 파일을 변환을 위해 외부 서버에 업로드하지 않습니다."]]},
    en:{title:"Free Batch Image Converter | Convert Multiple Images",description:"Convert up to 30 JPG, PNG, WebP, or HEIC/HEIF images to JPG, PNG, WebP, or AVIF in your browser.",heading:"Batch Image Converter",intro:"Instead of converting photos one at a time, select up to 30 files and process them with the same output format and quality setting. Review each file's result and download the images you need.",icon:ImageIcon,sections:[["Up to 30 images at once","Select multiple supported JPG/JPEG, PNG, WebP, or HEIC/HEIF images. The selection is limited to 30 files; unsupported formats are excluded from the conversion list."],["Output format and quality","Choose JPG, PNG, WebP, or AVIF as the output format. Quality options are 50%, 70%, 80%, 90%, and 100%. Actual file size and visual quality depend on the image content and output format."],["How to use it","Choose Image Tools and Batch Convert on the home page, then select multiple image files. Choose an output format and quality setting and start the batch conversion. When processing finishes, use each file's Download button to save its result."],["Review each file","Files are processed sequentially, and the result list shows whether each conversion succeeded or failed. Check any failed file separately and open downloaded images to verify the format and appearance."],["File processing","Batch conversion is designed to run sequentially in your browser. Image files are not uploaded to an external server for conversion."]]}
  },
  "qr-code": {
    ko:{title:"QR코드 생성 무료 도구 | URL 텍스트 Wi-Fi",description:"URL과 텍스트 등 필요한 정보를 간편하게 QR코드로 만드는 무료 온라인 도구입니다.",heading:"QR코드 생성",intro:"웹사이트 주소나 텍스트를 빠르게 공유할 때 사용할 수 있는 무료 QR코드 생성 도구입니다.",icon:QrCode,sections:[["사용할 수 있는 정보","웹사이트 주소, 간단한 텍스트, Wi-Fi 접속 정보 등 QR코드로 공유하기 적합한 정보를 입력할 수 있습니다."],["사용 방법","QR코드 메뉴에서 정보를 입력하고 생성된 QR코드를 확인한 뒤 필요한 방식으로 저장하세요."],["스캔 테스트","중요한 QR코드는 배포 전에 스마트폰으로 직접 스캔하여 정보가 정확한지 확인하세요."],["개인정보 주의","QR코드에 민감한 개인정보나 공개하면 안 되는 정보를 넣지 않는 것을 권장합니다."]]},
    en:{title:"Free QR Code Generator | URL Text Wi-Fi",description:"Create QR codes for URLs, text, and Wi-Fi information with a free online QR code generator.",heading:"QR Code Generator",intro:"Create a QR code when you need to share a website address or text quickly.",icon:QrCode,sections:[["Supported information","You can enter website URLs, short text, and suitable Wi-Fi connection information."],["How to use it","Open QR Code, enter the information, generate the code, and save it as needed."],["Scan test","For important QR codes, scan the generated code with a smartphone before publishing or printing it."],["Privacy note","Avoid putting sensitive personal information or information that should not be public into a QR code."]]}
  },
  "calculator": {
    ko:{title:"복합 계산기 무료 | 퍼센트 할인 부가세 증감률 마진",description:"퍼센트, 할인, 부가세, 증감률, 마진 등 자주 사용하는 계산을 한곳에서 확인하는 무료 계산기입니다.",heading:"복합 계산기",intro:"퍼센트와 할인, 부가세, 증감률, 마진 등 자주 필요한 계산을 브라우저에서 확인할 수 있습니다.",icon:Calculator,sections:[["퍼센트와 증감률","전체에서 일정 비율을 계산하거나 기존 값과 새로운 값의 증가·감소 비율을 확인할 수 있습니다."],["할인과 부가세","상품 가격을 기준으로 할인 금액과 할인 후 가격, 부가세 포함·제외 금액을 계산할 수 있습니다."],["마진 계산","판매가격과 원가를 기준으로 금액과 비율을 확인할 수 있습니다. 실제 세무·회계 업무에서는 적용 기준을 별도로 확인하세요."],["결과 확인","중요한 업무나 의사결정에 사용하기 전 입력값과 적용 기준을 직접 확인하세요."]]},
    en:{title:"Free Calculator | Percent Discount VAT Margin",description:"Calculate percentages, discounts, VAT, changes, and margins with a free browser-based calculator.",heading:"Calculator",intro:"Check common everyday calculations such as percentages, discounts, VAT, percentage changes, and margins in your browser.",icon:Calculator,sections:[["Percent and change","Calculate a percentage of a total or check the increase or decrease between two values."],["Discount and VAT","Calculate discount amounts, discounted prices, and VAT-inclusive or VAT-exclusive amounts."],["Margin","Check margin amounts and percentages from selling price and cost. Confirm the applicable accounting or tax rules for real business use."],["Check important results","Verify inputs and applicable rules before using results for important work or decisions."]]}
  },
  "loan-calculator": {
    ko:{title:"대출 이자 계산기 무료 | 원리금균등 상환 계산",description:"대출 원금, 금리, 기간을 입력해 예상 월 상환액과 총 이자 등을 확인하는 무료 계산기입니다.",heading:"대출 이자 계산기",intro:"대출 원금과 연이율, 상환 기간을 입력해 원리금균등 방식의 예상 상환 정보를 확인할 수 있습니다.",icon:Calculator,sections:[["계산 항목","대출 원금, 연이율, 상환 기간을 기준으로 예상 월 상환액과 총 상환액, 총 이자를 확인할 수 있습니다."],["사용 방법","복합 계산기에서 대출 이자를 선택하고 금액·금리·기간을 입력하세요."],["계산의 한계","실제 금융상품은 상환 방식, 금리 조건, 수수료, 우대금리 등에 따라 결과가 달라질 수 있습니다."],["중요한 금융 결정","이 계산기는 참고용입니다. 실제 대출 계약이나 금융 의사결정 전 금융기관의 공식 조건을 확인하세요."]]},
    en:{title:"Loan Interest Calculator | Estimate Monthly Payments",description:"Estimate monthly payments and total interest from loan amount, rate, and term.",heading:"Loan Calculator",intro:"Enter the principal, annual interest rate, and term to estimate payments using an equal-payment amortization method.",icon:Calculator,sections:[["What is calculated","The tool estimates monthly payment, total payment, and total interest from the entered principal, rate, and term."],["How to use it","Open Calculator, choose Loan Interest, and enter the amount, rate, and term."],["Important limitations","Actual financial products can differ because of repayment methods, fees, rate conditions, and discounts."],["Financial decisions","This calculator is for reference. Check official terms with the relevant financial institution before making a real loan decision."]]}
  },
  "installment-calculator": {
    ko:{title:"할부 계산기 무료 | 월 할부금과 총 이자 계산",description:"할부 원금, 금리, 개월 수를 입력해 예상 월 납입액과 총 이자를 계산하는 무료 도구입니다.",heading:"할부 계산기",intro:"할부 금액과 금리, 할부 기간을 입력해 예상 월 납입액과 총 상환액을 확인할 수 있습니다.",icon:Calculator,sections:[["무엇을 계산하나요?","입력한 할부 원금과 연이율, 개월 수를 기준으로 예상 월 납입액과 총 상환액, 총 이자를 계산합니다."],["사용 방법","복합 계산기에서 할부를 선택하고 원금·금리·기간을 입력하세요."],["실제 할부 조건","카드사나 금융기관의 실제 할부는 수수료, 무이자 조건, 상환 방식 등에 따라 달라질 수 있습니다."],["참고용 계산","실제 결제나 금융상품 선택 전에는 해당 금융기관이 제공하는 공식 금액과 조건을 확인하세요."]]},
    en:{title:"Installment Calculator | Monthly Payment Estimate",description:"Estimate monthly installment payments and total interest from principal, rate, and term.",heading:"Installment Calculator",intro:"Enter an installment amount, interest rate, and term to estimate monthly payments and total repayment.",icon:Calculator,sections:[["What is calculated","The tool estimates monthly payment, total repayment, and total interest from the entered principal, annual rate, and number of months."],["How to use it","Open Calculator, choose Installment, and enter the principal, rate, and term."],["Actual installment terms","Real card or financial-product terms can differ because of fees, promotional rates, and repayment methods."],["Reference only","Check the official amount and terms from the relevant provider before making an actual payment or financial decision."]]}
  },
  "unit-converter": {
    ko:{title:"단위 변환기 무료 | 길이 무게 넓이 부피 온도 데이터",description:"길이, 무게, 넓이, 부피, 온도, 데이터 용량을 간편하게 변환하는 무료 단위 변환기입니다.",heading:"단위 변환기",intro:"일상에서 자주 사용하는 길이·무게·넓이·부피·온도·데이터 용량 단위를 브라우저에서 변환할 수 있습니다.",icon:Ruler,sections:[["지원 단위","길이, 무게, 넓이, 부피, 온도, 데이터 용량 카테고리에서 다양한 단위를 선택할 수 있습니다."],["사용 방법","복합 계산기에서 단위 변환을 선택하고 카테고리와 입력 단위를 지정한 뒤 값을 입력하세요."],["변환 기준","일부 단위는 국제적으로 사용되는 환산 기준을 따르며, 온도는 섭씨·화씨·켈빈 간 변환을 지원합니다."],["결과 확인","계약, 거래, 제조 등 정확성이 중요한 업무에서는 해당 분야의 공식 단위 기준과 반올림 규칙을 함께 확인하세요."]]},
    en:{title:"Unit Converter | Length Weight Area Volume Temperature Data",description:"Convert length, weight, area, volume, temperature, and data units with a free browser-based unit converter.",heading:"Unit Converter",intro:"Convert commonly used length, weight, area, volume, temperature, and data units directly in your browser.",icon:Ruler,sections:[["Supported units","Choose from categories for length, weight, area, volume, temperature, and data size."],["How to use it","Open Calculator, choose Unit Converter, select a category and units, then enter a value."],["Conversion basis","Common conversion standards are used for supported units, with Celsius, Fahrenheit, and Kelvin temperature conversion."],["Check important results","For contracts, manufacturing, or other precision-sensitive work, confirm the applicable official unit standard and rounding rules."]]}
  },
  "time-calculator": {
    ko:{title:"시간 계산기 무료 | 시간 차이와 경과 시간 계산",description:"시작 시간과 종료 시간을 입력해 경과 시간과 휴식 시간을 계산하는 무료 시간 계산기입니다.",heading:"시간 계산기",intro:"두 시간 사이의 경과 시간을 계산하고 필요한 경우 휴식 시간을 제외한 실제 시간을 확인할 수 있습니다.",icon:Clock,sections:[["무엇을 계산하나요?","시작 시간과 종료 시간을 기준으로 전체 경과 시간을 계산하고 입력한 휴식 시간을 제외한 시간을 확인할 수 있습니다."],["사용 방법","복합 계산기에서 시간을 선택하고 시작·종료 시간을 입력하세요. 필요하면 휴식 시간을 입력할 수 있습니다."],["자정 넘김","종료 시간이 시작 시간보다 이른 경우 다음 날까지 이어지는 시간으로 계산될 수 있습니다."],["업무 기록 주의","근무시간이나 급여 계산에 사용할 때는 회사 규정과 법정 기준 등 실제 적용 기준을 별도로 확인하세요."]]},
    en:{title:"Time Calculator | Calculate Elapsed Time",description:"Calculate elapsed time between start and end times, with an optional break.",heading:"Time Calculator",intro:"Calculate elapsed time between two times and optionally subtract a break to estimate net time.",icon:Clock,sections:[["What is calculated","The tool calculates elapsed time between a start and end time and can subtract a break."],["How to use it","Open Calculator, choose Time, and enter the start and end times. Add a break when needed."],["Across midnight","If the end time is earlier than the start time, the calculation can treat it as continuing into the next day."],["Work-time note","For payroll or working-hour records, confirm the applicable company rules and legal standards separately."]]}
  },
  "text-tools": {
    ko:{title:"글자 수 세기 무료 | 공백 제외 바이트 계산",description:"글자 수, 공백 제외 글자 수, 줄 수, 단어 수와 UTF-8 바이트 수를 확인하는 무료 텍스트 도구입니다.",heading:"텍스트 도구",intro:"블로그, 자기소개서, 문서, 게시글처럼 글자 수 제한이 있는 글의 문자와 바이트 정보를 확인할 수 있습니다.",icon:Type,sections:[["확인 정보","전체 글자 수, 공백 제외 글자 수, 줄 수, 단어 수와 UTF-8 기준 바이트 수를 확인할 수 있습니다."],["사용 방법","텍스트 도구를 선택하고 글을 입력하거나 붙여넣으면 결과가 바로 표시됩니다."],["바이트와 글자 수","한글과 영문, 숫자, 특수문자는 인코딩에 따라 필요한 바이트 수가 달라질 수 있습니다."],["개인정보 주의","민감한 개인정보가 포함된 글은 온라인 도구에 입력하기 전에 필요한 보호조치를 확인하세요."]]},
    en:{title:"Character Counter | Characters Words Lines and Bytes",description:"Count characters, non-space characters, lines, words, and UTF-8 bytes with a free text tool.",heading:"Text Tools",intro:"Check character and byte information for blog posts, applications, documents, and other text with length limits.",icon:Type,sections:[["Available counts","Check total characters, characters excluding spaces, lines, words, and UTF-8 byte size."],["How to use it","Open Text Tools and paste or type your text. Results update as you work."],["Bytes versus characters","Byte size can differ from character count because different characters can use different numbers of bytes in UTF-8."],["Privacy note","Avoid entering sensitive personal information into an online tool unless appropriate safeguards are in place."]]}
  },
  "text-cleaner": {
    ko:{title:"텍스트 정리 도구 무료 | 공백 줄 중복 문장 정리",description:"줄 앞뒤 공백, 연속 공백, 빈 줄, 중복 줄을 정리하는 무료 온라인 텍스트 도구입니다.",heading:"텍스트 정리",intro:"복사한 텍스트의 불필요한 공백과 빈 줄, 중복 줄을 빠르게 정리할 수 있습니다.",icon:Type,sections:[["정리할 수 있는 항목","줄 앞뒤 공백 제거, 연속 공백·탭 정리, 빈 줄 제거, 중복 줄 제거 기능을 제공합니다."],["사용 방법","텍스트를 붙여넣고 필요한 정리 옵션을 선택하면 정리된 결과를 확인하고 복사할 수 있습니다."],["언제 유용한가요?","웹페이지나 문서에서 복사한 목록을 정리하거나 여러 줄의 텍스트를 깔끔하게 다듬을 때 활용할 수 있습니다."],["원본 보관","중복 줄 제거 등 일부 작업은 원래의 반복을 의도적으로 삭제할 수 있으므로 중요한 텍스트는 원본을 별도로 보관하세요."]]},
    en:{title:"Text Cleaner | Remove Spaces Blank and Duplicate Lines",description:"Clean leading spaces, repeated spaces, blank lines, and duplicate lines with a free browser text tool.",heading:"Text Cleaner",intro:"Clean unnecessary spaces, blank lines, and duplicate lines from pasted text.",icon:Type,sections:[["Cleaning options","Remove leading and trailing spaces, collapse repeated spaces and tabs, remove blank lines, and remove duplicate lines."],["How to use it","Paste text, choose the cleaning options you need, then review and copy the cleaned result."],["When useful","Useful for cleaning lists copied from websites or documents and tidying multi-line text."],["Keep the original","Some operations intentionally remove repeated content, so keep the original text separately when it matters."]]}
  },
  "pdf-tools": {
    ko:{title:"PDF 도구 무료 | 이미지 PDF 변환·합치기·분할",description:"이미지를 PDF로 변환하고 PDF를 합치거나 페이지를 관리·분할하며 기본 정보를 확인할 수 있는 무료 브라우저 기반 도구입니다.",heading:"PDF 도구",intro:"JPG·PNG 이미지를 PDF로 만들고, 여러 PDF를 하나로 합치거나 페이지를 삭제·순서 변경·분할하고 PDF의 기본 정보를 확인할 수 있습니다.",icon:FileText,sections:[["이미지를 PDF로 변환","여러 JPG 또는 PNG 이미지를 한 번에 추가해 하나의 PDF 파일로 만들 수 있습니다."],["PDF 합치기","여러 개의 PDF 파일을 선택해 선택한 순서대로 하나의 PDF로 병합할 수 있습니다."],["페이지 관리와 PDF 분할","PDF의 페이지를 선택해 삭제하거나 페이지 순서를 변경할 수 있으며, 원하는 시작 페이지와 끝 페이지를 지정해 새로운 PDF로 분할할 수 있습니다."],["PDF 정보 확인","PDF의 전체 페이지 수와 파일 크기를 확인할 수 있습니다."],["파일 처리와 주의사항","지원되는 PDF·이미지 작업은 브라우저에서 처리하도록 설계되어 있습니다. 중요한 문서는 작업 후 페이지 순서와 내용을 확인하고 원본 파일을 별도로 보관하세요."]]},
    en:{title:"Free PDF Tools | Images to PDF, Merge and Split",description:"Convert images to PDF, merge and manage PDF pages, split PDFs, and check basic PDF information in your browser.",heading:"PDF Tools",intro:"Create PDFs from JPG or PNG images, merge multiple PDFs, delete or reorder pages, split selected page ranges, and check basic PDF information.",icon:FileText,sections:[["Convert images to PDF","Add multiple JPG or PNG images and create a single PDF file from them."],["Merge PDFs","Select multiple PDF files and combine them into one PDF in the selected order."],["Manage pages and split PDFs","Delete selected pages or change page order, and create a new PDF from a chosen start and end page range."],["Check PDF information","Check the total page count and file size of a PDF."],["File processing and notes","Supported PDF and image operations are designed to run in the browser. For important documents, verify page order and content after processing and keep the original file separately."]]}
  },
  about: {
    ko:{title:"사이트 소개 | ToolMingle",description:"ToolMingle의 서비스 목적과 제공 기능을 안내합니다.",heading:"사이트 소개",intro:"ToolMingle은 이미지, QR코드, 계산, 텍스트, PDF 작업을 브라우저에서 간편하게 이용할 수 있는 무료 웹 도구입니다.",icon:ShieldCheck,sections:[["제공 기능","이미지 변환·압축·크기 조정·편집·일괄 변환·용량 비교·DPI 계산, QR코드, 계산, 텍스트, PDF 도구를 제공합니다."],["브라우저 중심 처리","지원되는 파일 작업은 브라우저에서 직접 처리하는 것을 우선합니다."],["서비스 운영","기능과 화면은 안정적인 운영과 개선을 위해 변경될 수 있습니다."]]},
    en:{title:"About ToolMingle",description:"Learn about ToolMingle and its browser-based tools.",heading:"About ToolMingle",intro:"ToolMingle provides free browser-based tools for images, QR codes, calculations, text, and PDF tasks.",icon:ShieldCheck,sections:[["Tools","Image conversion, compression, resizing, editing, batch conversion, size comparison, DPI calculation, QR, calculator, text, and PDF tools."],["Browser-focused processing","Supported file operations are designed to prioritize processing directly in the browser."],["Service operation","Features and screens may change as the service is maintained and improved."]]}
  },
  privacy: {
    ko:{title:"개인정보처리방침 | ToolMingle",description:"ToolMingle의 개인정보 및 쿠키, 방문 통계, 광고 관련 처리 방침입니다.",heading:"개인정보처리방침",intro:"ToolMingle은 서비스 운영에 필요한 범위에서 정보를 최소한으로 처리하고 브라우저 처리를 우선합니다.",icon:ShieldCheck,sections:[["1. 파일 처리","이미지 변환·압축·크기 조정 등 브라우저 기반 파일 작업은 사용자의 브라우저에서 처리하도록 설계되어 있으며 변환을 위해 이미지 파일을 사이트 서버에 저장하지 않습니다."],["2. 방문 통계 및 기술 정보","현재 사이트는 Cloudflare Web Analytics 등 기술·방문 통계 서비스를 사용할 수 있습니다. 이러한 서비스에는 각 제공자의 개인정보 및 쿠키 정책이 적용될 수 있습니다."],["3. 광고 서비스","사이트에는 Google AdSense 광고 코드가 포함되어 있습니다. 광고가 게재되는 경우 Google 및 광고 파트너가 쿠키, IP 주소 또는 기기·브라우저 식별자 등을 사용하여 광고를 제공하고 광고 성과를 측정할 수 있습니다. 개인 맞춤 광고와 데이터 이용 방식은 Google 설정, 이용자의 동의 및 적용 법령에 따라 달라질 수 있습니다."],["4. Google의 데이터 이용 및 쿠키","Google은 자체 정책에 따라 광고 제공·측정 및 부정행위 방지를 위해 정보를 처리할 수 있습니다. Google 광고 설정에서 광고 개인 최적화 옵션을 관리할 수 있으며, 자세한 내용은 Google 개인정보처리방침(https://policies.google.com/privacy)을 확인하세요."],["5. 문의 정보","문의하기를 통해 제공한 연락처는 문의 답변과 서비스 개선에 필요한 범위에서 이용할 수 있습니다."],["6. 외부 서비스","Cloudflare Web Analytics 등 실제 사용 중인 외부 서비스에는 각 제공자의 정책이 적용됩니다. 광고 및 분석 서비스의 작동 방식은 제공자의 정책과 사이트 설정에 따라 달라질 수 있습니다."],["7. EU·영국·스위스 이용자","해당 지역 이용자의 광고 관련 처리는 Google의 동의 정책과 적용 법령에 따라 처리될 수 있습니다."],["8. 변경","서비스 기능이나 외부 서비스가 변경되는 경우 이 방침도 실제 운영 상태에 맞게 업데이트합니다."]]},
    en:{title:"Privacy Policy | ToolMingle",description:"ToolMingle privacy, cookies, analytics, and advertising information.",heading:"Privacy Policy",intro:"ToolMingle minimizes information processing where practical and prioritizes browser-based processing.",icon:ShieldCheck,sections:[["1. File processing","Browser-based image operations are designed to process files in the browser and do not store image files on the site server for conversion."],["2. Analytics and technical information","The site uses Cloudflare Web Analytics and similar technical analytics services. Their respective policies may apply."],["3. Advertising","Google AdSense advertising code is included on this site. If ads are served, Google and its advertising partners may use cookies, IP addresses, or device/browser identifiers to deliver ads, measure performance, and help prevent fraud. Personalization and data use may depend on Google settings, user consent, and applicable law."],["4. Google data and cookies","Google may process information for ad delivery, measurement, and fraud prevention under its policies. You can manage ad personalization in Google Ads Settings. See Google’s Privacy Policy at https://policies.google.com/privacy."],["5. Contact information","Contact details provided through inquiries may be used to respond and improve the service as needed."],["6. External services","The policies of external services actually used on the site, including Cloudflare Web Analytics, apply to their services. How advertising and analytics operate may depend on the provider policies and site settings."],["7. EEA, UK, and Switzerland","Advertising-related processing for users in these regions may follow Google's consent policies and applicable laws."],["8. Changes","This policy may be updated when service features or external services change."]]}
  },
  terms: {
    ko:{title:"이용약관 | ToolMingle",description:"ToolMingle의 이용약관과 서비스 이용 시 유의사항을 안내합니다.",heading:"이용약관",intro:"ToolMingle은 일상적인 파일·텍스트·계산 작업을 돕는 무료 웹 도구를 제공합니다.",icon:FileText,sections:[["서비스 이용","사용자는 관련 법령과 일반적인 웹 이용 규칙을 준수하여 서비스를 이용해야 합니다."],["결과 확인","계산·변환 결과는 편의를 위한 것이므로 중요한 업무에 사용하기 전 결과와 적용 기준을 확인해야 합니다."],["파일과 개인정보","사용자는 자신이 입력하거나 업로드하는 정보에 대한 적법한 권한을 보유해야 합니다."],["서비스 변경","서비스 기능과 화면은 안정적인 운영과 개선을 위해 변경되거나 일시 중단될 수 있습니다."],["면책","서비스는 가능한 범위에서 정상적인 기능을 제공하도록 운영하지만 모든 환경에서 오류가 없음을 보장하지 않습니다."]]},
    en:{title:"Terms of Use | ToolMingle",description:"ToolMingle terms and important notes for using the service.",heading:"Terms of Use",intro:"ToolMingle provides free web tools for everyday file, text, and calculation tasks.",icon:FileText,sections:[["Use of the service","Use the service in compliance with applicable laws and ordinary web-use rules."],["Check results","Calculations and conversions are provided for convenience. Verify results and applicable rules before important use."],["Files and information","You must have appropriate rights to files and information you enter or upload."],["Service changes","Features and screens may change or be temporarily unavailable during maintenance or improvement."],["Disclaimer","The service is operated to provide functionality where practical, but error-free operation in every environment is not guaranteed."]]}
  },
  contact: {
    ko:{title:"문의하기 | ToolMingle",description:"ToolMingle의 오류 신고 및 개선 의견 문의 방법을 안내합니다.",heading:"문의하기",intro:"서비스 이용 중 오류나 개선 의견이 있다면 아래 이메일로 알려주세요.",icon:Mail,sections:[["문의 이메일","lucidpoverty@gmail.com"],["문의 방법","이메일 주소를 클릭하면 문의 메일을 작성할 수 있습니다."],["문의 내용","사용한 기능, 발생 상황, 기기와 브라우저 정보를 함께 적어주시면 확인에 도움이 됩니다."],["개인정보 주의","문의에 불필요한 주민등록번호, 비밀번호, 금융정보 등 민감한 개인정보를 보내지 마세요."]]},
    en:{title:"Contact | ToolMingle",description:"Contact ToolMingle about errors, questions, and suggestions.",heading:"Contact",intro:"If you find an error or have a suggestion, please contact us by email.",icon:Mail,sections:[["Email","lucidpoverty@gmail.com"],["How to contact","Click the email address to start a message."],["Useful details","Include the tool used, what happened, and your device and browser when reporting an issue."],["Privacy note","Do not send unnecessary sensitive information such as passwords or financial details."]]}
  }
};

type QAItem = { q: string; a: string };

const usageExamples: Partial<Record<PageKey, Partial<Record<Lang, string[]>>>> = {
  "image-converter": { ko:["PNG 이미지를 WebP로 바꿔 웹사이트에 사용할 수 있습니다.","HEIC 사진을 JPG로 변환해 일반 문서나 프로그램에서 활용할 수 있습니다."], en:["Convert a PNG image to WebP for use on a website.","Convert a HEIC photo to JPG for wider compatibility with documents and apps."] },
  "image-compressor": { ko:["이메일 첨부나 웹 업로드 전에 이미지 파일 용량을 줄일 수 있습니다.","사진의 픽셀 크기는 유지하면서 파일 크기를 줄이는 데 활용할 수 있습니다."], en:["Reduce an image before attaching it to an email or uploading it to a website.","Reduce file size while keeping the image dimensions unchanged."] },
  "image-resizer": { ko:["프로필 사진을 필요한 픽셀 크기에 맞춰 조절할 수 있습니다.","웹사이트에 올릴 큰 사진의 가로·세로 크기를 줄일 수 있습니다."], en:["Resize a profile photo to the required pixel dimensions.","Reduce a large photo to a suitable width and height for a website."] },
  "image-size-compare": { ko:["압축 전후 두 이미지의 파일 용량을 비교할 수 있습니다.","JPG와 WebP처럼 형식이 다른 이미지의 용량을 비교할 수 있습니다."], en:["Compare an image before and after compression.","Compare the file sizes of different formats such as JPG and WebP."] },
  "image-dpi-calculator": { ko:["300 DPI 이미지의 예상 인쇄 크기를 픽셀 기준으로 확인할 수 있습니다.","인쇄용 이미지의 픽셀 크기를 기준으로 실제 출력 크기를 가늠할 수 있습니다."], en:["Estimate the print size of a 300 DPI image from its pixel dimensions.","Estimate physical output size from the pixel dimensions of a print image."] },
  "image-editor": { ko:["사진을 시계 방향으로 90도 돌리고 좌우 반전해 방향을 바로잡을 수 있습니다.","원본 사진에서 필요한 영역의 X·Y 위치와 가로·세로 픽셀을 지정해 잘라낼 수 있습니다."], en:["Rotate a sideways photo by 90 degrees and flip it horizontally to correct its orientation.","Crop a photo by specifying the X/Y starting point and the width and height in pixels."] },
  "batch-converter": { ko:["여행 사진 20장을 WebP 형식과 80% 품질로 한 번에 변환할 수 있습니다.","여러 제품 사진을 JPG로 통일해 문서나 쇼핑몰에 사용할 수 있습니다."], en:["Convert 20 travel photos to WebP at 80% quality in one batch.","Convert a set of product photos to JPG for use in documents or an online store."] },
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

const practicalGuides: Partial<Record<PageKey, Partial<Record<Lang, string>>>> = {
  "image-converter": {
    ko: "변환 전에는 필요한 파일 형식과 투명 배경 보존 여부를 먼저 확인하세요. 예를 들어 투명 배경이 있는 PNG를 JPEG로 바꾸면 흰 배경으로 합성되므로, 투명도를 유지해야 한다면 PNG나 WebP 결과를 선택하고 저장한 파일을 다시 열어 확인하세요.",
    en: "Before converting, check the required file format and whether transparency must be preserved. For example, converting a transparent PNG to JPEG composites it on white; choose PNG or WebP when transparency matters, then reopen the saved file to verify it."
  },
  "image-compressor": {
    ko: "압축 도구는 원본 크기의 90%, 70%, 50% 품질 설정으로 WebP 파일을 만듭니다. 같은 사진도 내용과 질감에 따라 결과 용량이 달라지므로, 먼저 중간 설정으로 변환한 뒤 원본과 결과의 용량·화질을 비교해 선택하세요. 압축 후 파일이 항상 더 작아지는 것은 아닙니다.",
    en: "The compressor creates a WebP file with 90%, 70%, or 50% quality settings. File size varies with image content and texture, so try the middle setting first and compare both size and appearance with the original. Compression does not guarantee a smaller file every time."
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
    ko: "현재 PDF 메뉴는 JPG·PNG 이미지로 PDF 만들기, PDF 합치기, 페이지 삭제·순서 변경, 페이지 범위 분할, 문서 정보 확인을 지원합니다. 이미지로 PDF를 만들 때 각 이미지는 최대 595×842포인트 범위에 맞게 비율을 유지해 축소하고 확대하지 않으며, JPEG 품질 90%로 포함합니다. 중요한 파일은 결과 PDF를 열어 페이지 방향·잘림·순서를 확인하고 원본도 보관하세요.",
    en: "The PDF tools currently create PDFs from JPG/PNG images, merge PDFs, delete or reorder pages, split a page range, and show document information. When creating a PDF from images, each image is scaled down proportionally to fit within 595×842 points, never enlarged, and embedded at 90% JPEG quality. Open the result to check page orientation, cropping, and order, and keep the original file."
  }
};

const toolEntry: Partial<Record<PageKey, string>> = {
  "image-converter": "image-converter", "image-compressor": "image-compressor",
  "image-resizer": "image-resizer", "image-size-compare": "image-size-compare",
  "image-dpi-calculator": "image-dpi-calculator", "image-editor": "image-editor", "batch-converter": "batch-converter", "qr-code": "qr-code",
  "calculator": "calculator", "loan-calculator": "loan-calculator",
  "installment-calculator": "installment-calculator", "unit-converter": "unit-converter",
  "time-calculator": "time-calculator", "text-tools": "text-tools",
  "text-cleaner": "text-cleaner", "pdf-tools": "pdf-tools"
};

const faqItems: Partial<Record<PageKey, Partial<Record<Lang, QAItem[]>>>> = {
  "image-converter": { ko:[{q:"이미지 변환을 위해 파일을 업로드하나요?",a:"변환 처리는 브라우저에서 수행하도록 설계되어 있어 변환을 위해 이미지 파일을 외부 서버에 업로드하지 않습니다."},{q:"JPG, PNG, WebP를 서로 변환할 수 있나요?",a:"지원되는 입력 형식과 출력 형식 범위에서 서로 변환할 수 있습니다."},{q:"투명 배경을 유지하려면 어떤 형식을 선택해야 하나요?",a:"투명도가 필요하면 PNG 또는 WebP를 선택하세요. JPEG는 투명 배경을 지원하지 않으므로 변환 시 배경이 채워질 수 있습니다."}], en:[{q:"Do I need to upload my image to a server?",a:"The conversion is designed to run in your browser, so the image is not uploaded to an external server for conversion."},{q:"Can I convert between JPG, PNG, and WebP?",a:"Yes, conversion is available between the supported input and output formats."},{q:"Which format should I choose to keep transparency?",a:"Choose PNG or WebP when transparency matters. JPEG does not support transparent pixels, so the background may be filled during conversion."}] },
  "image-compressor": { ko:[{q:"이미지 압축하면 크기도 작아지나요?",a:"이 도구는 파일 용량을 줄이는 데 초점을 두며 이미지의 가로·세로 크기를 유지하는 방식으로 사용할 수 있습니다."},{q:"압축하면 화질이 떨어지나요?",a:"압축 정도에 따라 품질에 영향을 줄 수 있으므로 중요한 원본은 별도로 보관하는 것이 좋습니다."},{q:"압축한 파일이 항상 더 작아지나요?",a:"항상 그렇지는 않습니다. 원본 이미지의 내용과 질감에 따라 압축 결과가 원본보다 커질 수도 있으므로 파일 용량을 직접 비교하세요."}], en:[{q:"Does compression change the image dimensions?",a:"The tool focuses on reducing file size while keeping the image dimensions unchanged."},{q:"Will compression reduce image quality?",a:"Stronger compression can affect quality, so keep the original for important images."},{q:"Will the compressed file always be smaller?",a:"Not always. The result depends on image content and texture, and a converted file can occasionally be larger. Compare the resulting file size with the original."}] },
  "image-resizer": { ko:[{q:"이미지 비율을 유지할 수 있나요?",a:"사진이 찌그러지는 것을 줄이려면 원본 가로세로 비율을 유지하는 것이 좋습니다."},{q:"이미지 크기를 줄이면 용량도 줄어드나요?",a:"픽셀 수가 줄어들면 일반적으로 파일 용량을 줄이는 데 도움이 되지만 실제 용량은 이미지와 형식에 따라 달라집니다."},{q:"가로와 세로를 각각 원하는 값으로 설정할 수 있나요?",a:"비율 잠금을 해제하면 두 값을 따로 입력할 수 있습니다. 다만 원본 비율과 다르게 설정하면 사진이 늘어나거나 눌려 보일 수 있습니다."}], en:[{q:"Can I keep the original aspect ratio?",a:"Keeping the original aspect ratio helps prevent distortion."},{q:"Does resizing reduce file size?",a:"Reducing pixel dimensions often helps reduce file size, but the actual result depends on the image and format."},{q:"Can I set width and height independently?",a:"Yes. Unlock the aspect ratio to enter both dimensions separately. Note that values with a different ratio can stretch or compress the image."}] },
  "image-size-compare": { ko:[{q:"무엇을 비교할 수 있나요?",a:"두 이미지의 파일 크기와 형식, 용량 차이와 증감률을 비교할 수 있습니다."},{q:"두 번째 이미지가 더 크면 왜 음수로 표시되나요?",a:"변화율은 첫 번째 이미지 용량을 기준으로 두 번째 이미지의 차이를 계산합니다. 두 번째 파일이 더 크면 증가를 나타내는 음수 값으로 표시되므로 파일 선택 순서를 확인하세요."}], en:[{q:"What can I compare?",a:"You can compare the file size, format, absolute difference, and percentage change of two images."},{q:"Why can the percentage be negative?",a:"The percentage is calculated from the first image toward the second. If the second file is larger, the result is negative, so check the order in which you selected the files."}] },
  "image-dpi-calculator": { ko:[{q:"DPI가 높으면 인쇄 크기가 커지나요?",a:"같은 픽셀 크기라면 DPI가 높을수록 계산되는 물리적 인쇄 크기는 작아집니다."},{q:"300 DPI로 인쇄하려면 이미지 픽셀이 얼마나 필요한가요?",a:"원하는 인쇄 크기(인치)에 300을 곱해 필요한 픽셀 수를 가늠할 수 있습니다. 예를 들어 가로 8인치 출력에는 약 2400px가 필요합니다."}], en:[{q:"Does a higher DPI make the print larger?",a:"For the same pixel dimensions, a higher DPI produces a smaller calculated physical print size."},{q:"How many pixels do I need for a 300 DPI print?",a:"Multiply the intended print dimension in inches by 300 to estimate the required pixels. An 8-inch-wide print needs about 2,400 pixels across."}] },
  "image-editor": { ko:[{q:"이미지를 몇 도씩 회전할 수 있나요?",a:"회전 버튼을 누를 때마다 90도씩 회전하며 반대 방향 버튼으로 되돌릴 수 있습니다."},{q:"자르기 영역은 어떻게 지정하나요?",a:"X와 Y 시작 좌표, 가로와 세로 크기를 원본 이미지의 픽셀 단위로 입력합니다. 영역은 원본 이미지 안에 있어야 합니다."}], en:[{q:"How much can I rotate an image?",a:"Each rotation control changes the image by 90 degrees, and the reverse control rotates it in the opposite direction."},{q:"How do I set the crop area?",a:"Enter the X and Y starting coordinates and the crop width and height in pixels. The crop area must remain within the original image."}] },
  "batch-converter": { ko:[{q:"한 번에 몇 개까지 변환할 수 있나요?",a:"한 번에 최대 30개까지 지원되는 이미지 파일을 선택할 수 있습니다."},{q:"모든 파일이 같은 형식과 품질로 변환되나요?",a:"한 번 선택한 출력 형식과 품질 설정이 선택한 파일 전체에 적용됩니다. 변환 결과는 파일별로 확인하고 다운로드할 수 있습니다."}], en:[{q:"How many images can I convert at once?",a:"You can select up to 30 supported image files in one batch."},{q:"Does every file use the same format and quality?",a:"The selected output format and quality setting apply to the entire batch. You can review and download each file's result individually."}] },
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

const toolKeys: PageKey[] = ["image-converter","image-compressor","image-resizer","image-size-compare","image-dpi-calculator","image-editor","batch-converter","qr-code","calculator","loan-calculator","installment-calculator","unit-converter","time-calculator","text-tools","text-cleaner","pdf-tools"];

export function getSEOPageMetadata(page: PageKey, language: Lang) {
  const data = pages[page][language] ?? pages[page].en!;
  const faq = faqItems[page]?.[language] ?? faqItems[page]?.en ?? [];
  return { title: data.title, description: data.description, heading: data.heading, faq };
}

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
    "time-calculator":["calculator","unit-converter","loan-calculator","installment-calculator"],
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
      <div className="mx-auto max-w-4xl">
        <div className="mb-3 flex justify-end"><LanguageSelector light /></div>
        <header className="mb-5 rounded-3xl bg-gradient-to-br from-blue-600 via-sky-500 to-cyan-400 px-5 py-7 text-white shadow-lg sm:px-10 sm:py-9">
          <div className="mb-4 inline-flex rounded-xl bg-white/15 p-3"><Icon className="h-7 w-7"/></div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{data.heading}</h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-blue-50 sm:text-base">{data.intro}</p>
        </header>

        <article className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-8">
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

          {!infoPages.includes(page) && (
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

export function getSEOPage(pathname: string): PageKey | null {
  const path=pathname.replace(/\/$/,"")||"/";
  if(path==="/") return null;
  const key=path.slice(1) as PageKey;
  return pages[key] ? key : null;
}

