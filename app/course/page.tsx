import type { Metadata } from 'next';
import CourseNavbar from '@/components/CourseNavbar';
import SiteFooter from '@/components/SiteFooter';
import TaglineReveal from '@/components/TaglineReveal';
import FaqAccordion from '@/components/FaqAccordion';
import WaitlistForm from '@/components/WaitlistForm';
import { VluGeoCornerPattern } from '@/components/VluBrandEmblem';

export const metadata: Metadata = {
  title: 'Khóa Học Thiết Kế Mạch PCB Altium & Lập Trình STM32 | NTABLP',
  description:
    'Lộ trình 8 tuần tự vẽ bo mạch in trên Altium Designer, hàn linh kiện dán và lập trình ARM STM32 do kỹ sư Nguyễn Tuấn Anh (Điện tử - Viễn thông, ĐH Khoa học Huế) trực tiếp hướng dẫn.',
  keywords: [
    'Khóa học điện tử viễn thông',
    'thiết kế mạch PCB',
    'học Altium Designer',
    'lập trình STM32',
    'ESP32 IoT',
    'NTABLP',
    'Nguyễn Tuấn Anh',
    'HUSC',
  ],
  alternates: {
    canonical: 'https://ta.tuananhhusc.id.vn/course/',
    languages: {
      'vi-VN': 'https://ta.tuananhhusc.id.vn/course/',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: 'https://ta.tuananhhusc.id.vn/course/',
    siteName: 'NTABLP • Nguyễn Tuấn Anh',
    title: 'Khóa Học Thiết Kế Mạch PCB Altium & STM32 | NTABLP',
    description: 'Tự thiết kế bo mạch in, hàn linh kiện dán SMD và lập trình vi điều khiển STM32 chạy thật trong 8 tuần.',
    images: [
      {
        url: '/image/og-course.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'Khóa học Thiết kế mạch in Altium PCB & Lập trình STM32 — NTABLP',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@ntablp',
    title: 'Khóa Học Thiết Kế Mạch PCB Altium & STM32 | NTABLP',
    description: 'Tự thiết kế bo mạch in, hàn linh kiện dán SMD và lập trình vi điều khiển STM32 chạy thật trong 8 tuần.',
    images: [
      {
        url: '/image/og-course.jpg',
        width: 1200,
        height: 630,
        alt: 'Khóa học Thiết kế mạch in Altium PCB & Lập trình STM32 — NTABLP',
      },
    ],
  },
};

const faqItems = [
  {
    question: 'Khóa học này hợp với những ai?',
    answer:
      'Phù hợp với sinh viên ngành Điện tử - Viễn thông, Kỹ thuật Máy tính, Cơ điện tử, Công nghệ Thông tin hoặc người làm phần mềm muốn tự thiết kế phần cứng thay vì chỉ lắp sẵn module rời.',
  },
  {
    question: 'Chưa từng hàn mạch hay lập trình STM32 có theo kịp không?',
    answer:
      'Theo kịp. Hai tuần đầu đi chậm từ cách đọc thông số linh kiện trên datasheet, tính mạch nguồn cơ bản và viết từng đoạn code điều khiển ngoại vi trước khi ghép thành dự án hoàn chỉnh.',
  },
  {
    question: 'Máy tính cấu hình cỡ nào thì cài được phần mềm?',
    answer:
      'Một máy tính chạy Windows có tối thiểu 8 GB RAM và ổ cứng SSD là đủ để chạy ổn định Altium Designer cùng bộ công cụ lập trình STM32CubeIDE.',
  },
  {
    question: 'Tiền mua linh kiện thực hành hết khoảng bao nhiêu?',
    answer:
      'Danh sách linh kiện được chọn tối ưu với tổng chi phí dưới 400.000 VNĐ, kèm bảng mã linh kiện (BOM) chi tiết và gợi ý nơi đặt mua tại Việt Nam để bạn không mua dư hay mua nhầm chân.',
  },
  {
    question: 'Hình thức học và trao đổi bài tập như thế nào?',
    answer:
      'Bài giảng quay rõ cả thao tác màn hình lẫn góc cận bàn hàn linh kiện, đính kèm file mẫu để đối chiếu. Mọi câu hỏi về mạch hoặc code đều được trao đổi trực tiếp trong nhóm học viên.',
  },
  {
    question: 'Đặt mạch về hàn xong mà không chạy thì xử lý ra sao?',
    answer:
      'Bạn gửi lại file sơ đồ nguyên lý, layout hoặc quay ngắn hiện tượng đo được trên đồng hồ vạn năng. Tôi sẽ cùng bạn khoanh vùng từng nhánh nguồn, kiểm tra chân nạp và tìm ra lỗi cho tới khi mạch chạy ổn định.',
  },
];

const courseJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Course',
      name: 'Khóa Học Thiết Kế Bo Mạch In Altium & Lập Trình Vi Điều Khiển STM32',
      description:
        'Lộ trình thực hành 8 tuần từ đọc datasheet, vẽ mạch in nhiều lớp trên Altium Designer, đặt gia công PCB đến lập trình ARM Cortex-M STM32 và kết nối cảm biến IoT.',
      provider: {
        '@type': 'Person',
        name: 'Nguyễn Tuấn Anh',
        jobTitle: 'Kỹ sư Điện tử - Viễn thông (ĐH Khoa học, ĐH Huế)',
        url: 'https://ta.tuananhhusc.id.vn/',
      },
      inLanguage: 'vi',
      hasCourseInstance: {
        '@type': 'CourseInstance',
        courseMode: 'online',
        inLanguage: 'vi',
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Trang chủ',
          item: 'https://ta.tuananhhusc.id.vn/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Khóa học Altium PCB & STM32',
          item: 'https://ta.tuananhhusc.id.vn/course/',
        },
      ],
    },
  ],
};

export default function CoursePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />
      <CourseNavbar />

      <main id="main-content" tabIndex={-1}>
        {/* Academic Navy Hero Band + Workbench Video */}
        <section className="vlu-subpage-hero">
          <VluGeoCornerPattern stroke="#febd25" position="top-right" />
          <div className="vlu-container">
            <div className="vlu-course-hero-center">
              <span className="vlu-flag-ribbon" style={{ marginBottom: 18 }}>
                Lộ trình thực hành 8 tuần
              </span>

              <h1>
                Tự thiết kế bo mạch in trên Altium và lập trình STM32 chạy thật sau 8 tuần
              </h1>

              <p>
                Đi trọn một vòng đời sản phẩm phần cứng: chọn linh kiện theo datasheet, vẽ PCB 2–4 lớp, xuất file đặt xưởng gia công, tự tay hàn mạch dán và viết firmware điều khiển cảm biến.
              </p>

              <div className="vlu-hero-actions" style={{ justifyContent: 'center' }}>
                <a href="#register" className="vlu-flag-btn">
                  Nhận ưu đãi đăng ký sớm 30%
                </a>
                <a href="#preview" className="vlu-flag-btn vlu-flag-btn--outline-light">
                  Xem video giới thiệu
                </a>
              </div>

              <p className="vlu-proof-note">
                Biên soạn bởi Nguyễn Tuấn Anh (Điện tử - Viễn thông, ĐH Khoa học Huế) từ kinh nghiệm thiết kế và đo kiểm hơn 20 nguyên mẫu phần cứng.
              </p>
            </div>

            <div className="vlu-video-frame" id="preview">
              <video controls preload="metadata" poster="/image/video-poster.webp">
                <source src="/video/coming%20soon.mp4" type="video/mp4" />
                Trình duyệt của bạn không hỗ trợ phát video này.
              </video>
            </div>
          </div>
        </section>

        {/* Tagline Reveal on Ice-Blue Band */}
        <TaglineReveal
          kicker="Cách chúng ta học phần cứng"
          text="Một bản vẽ đẹp trên màn hình vẫn có thể cháy nguồn ngay lần cấp điện đầu tiên. Thứ tạo nên một kỹ sư phần cứng là kỷ luật tính toán, kiểm tra kỹ từng đường mạch và bình tĩnh đo bắt lỗi ngoài thực tế."
        />

        {/* Problem vs Solution Contrast (#ffffff) */}
        <section className="vlu-section vlu-section--white">
          <div className="vlu-container">
            <div className="vlu-split-head">
              <div className="vlu-split-head-left">
                <h2 className="vlu-section-title">Vì sao nhiều bạn tự học điện tử dễ nản giữa chừng?</h2>
              </div>
              <div className="vlu-split-head-right">
                <p className="vlu-section-lead">
                  Khoảng cách lớn nhất nằm giữa bài tập trên giấy và lúc cầm đồng hồ đo từng nhánh nguồn trên bo mạch thật.
                </p>
              </div>
            </div>

            <div className="vlu-contrast-grid">
              <div className="vlu-contrast-card vlu-contrast-card--problem">
                <h3>Vướng mắc thường gặp khi tự mày mò</h3>
                <ul className="vlu-contrast-list">
                  <li>Học nhiều công thức lý thuyết nhưng mở datasheet ra vẫn lúng túng không biết chọn giá trị tụ, trở ra sao.</li>
                  <li>Vẽ xong mạch trên phần mềm, đặt xưởng gửi về mới phát hiện sai chân footprint hoặc chạm nguồn khi cấp điện.</li>
                  <li>Code cho vi điều khiển hay bị kẹt ngắt hoặc nhiễu ADC mà không biết khoanh vùng lỗi ở phần cứng hay phần mềm.</li>
                  <li>Mất hàng tuần loay hoay vì không có ai xem giúp bản vẽ trước lúc xuất file Gerber.</li>
                </ul>
              </div>

              <div className="vlu-contrast-card vlu-contrast-card--solution">
                <h3>Cách tiếp cận trong khóa học NTABLP</h3>
                <ul className="vlu-contrast-list">
                  <li>Học trực tiếp trên các khối mạch nguồn, mạch nạp và mạch cảm biến đã được đo kiểm chạy ổn định.</li>
                  <li>Nắm bộ quy tắc kiểm tra lỗi thiết kế (DRC) và danh mục rà soát footprint trước khi gửi xưởng gia công.</li>
                  <li>Lập trình STM32 có cấu trúc rõ ràng, hiểu bản chất thanh ghi, DMA, ngắt Timer và quản lý tác vụ FreeRTOS.</li>
                  <li>Được góp ý trực tiếp trên file thiết kế của chính bạn và hướng dẫn quy trình đo nguồn an toàn trước khi nạp code.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Four Core Outcomes (#f5f6fc) */}
        <section className="vlu-section vlu-section--cool" id="benefits">
          <div className="vlu-container">
            <div className="vlu-faculties-layout">
              <div className="vlu-faculties-sticky">
                <h2 className="vlu-section-title">Bốn kỹ năng bạn tự tay làm được sau 8 tuần</h2>
                <p>
                  Mỗi phần đều có bài thực hành cụ thể để bạn tự kiểm chứng trên bo mạch của mình.
                </p>
                <a href="#register" className="vlu-flag-btn">
                  Giữ suất ưu đãi 30%
                </a>
              </div>

              <div className="vlu-domains-grid">
                <article className="vlu-domain-cell">
                  <span className="vlu-cat-label">Thiết kế PCB</span>
                  <h3>Vẽ mạch in chuẩn xưởng trên Altium Designer</h3>
                  <p>
                    Tạo thư viện linh kiện chuẩn xác, vẽ sơ đồ nguyên lý sạch sẽ, đi dây mạch 2 đến 4 lớp có mặt mass liền mạch và xuất đầy đủ bộ file Gerber, BOM, Pick &amp; Place.
                  </p>
                </article>

                <article className="vlu-domain-cell">
                  <span className="vlu-cat-label">Lập trình nhúng</span>
                  <h3>Làm chủ vi điều khiển ARM STM32</h3>
                  <p>
                    Cấu hình xung nhịp, ngoại vi UART/SPI/I2C, dùng DMA giảm tải cho CPU, xử lý ngắt Timer chính xác và tổ chức đa luồng gọn gàng với FreeRTOS.
                  </p>
                </article>

                <article className="vlu-domain-cell">
                  <span className="vlu-cat-label">Kết nối không dây</span>
                  <h3>Truyền dữ liệu cảm biến qua LoRa &amp; MQTT</h3>
                  <p>
                    Đọc dữ liệu cảm biến, đóng gói bản tin, truyền tầm xa qua sóng LoRa 433 MHz và đẩy dữ liệu lên bảng theo dõi từ xa qua giao thức MQTT.
                  </p>
                </article>

                <article className="vlu-domain-cell">
                  <span className="vlu-cat-label">Lắp ráp &amp; Đo kiểm</span>
                  <h3>Hàn linh kiện dán SMD và dò lỗi phần cứng</h3>
                  <p>
                    Thực hành hàn linh kiện chân nhỏ (0603, LQFP), kiểm tra ngắn mạch trước khi cấp nguồn, đo dạng xung tín hiệu và xử lý sự cố thực tế trên bàn đo.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* Three Steps Roadmap (#ffffff) */}
        <section className="vlu-section vlu-section--white" id="how-it-works">
          <div className="vlu-container">
            <div className="vlu-split-head">
              <div className="vlu-split-head-left">
                <h2 className="vlu-section-title">Ba chặng từ ý tưởng đến bo mạch chạy thật</h2>
              </div>
              <div className="vlu-split-head-right">
                <p className="vlu-section-lead">
                  Bám sát đúng quy trình làm một sản phẩm phần cứng ngoài đời thực, không nhảy cóc bước nào.
                </p>
              </div>
            </div>

            <div className="vlu-steps-grid">
              <article className="vlu-step-card">
                <span className="vlu-step-num">1</span>
                <h3>Đọc datasheet &amp; Tính chọn linh kiện</h3>
                <p>
                  Xác định điện áp, dòng cực đại và công suất tiêu tán an toàn cho khối nguồn, linh kiện bảo vệ và cảm biến trước khi đặt nét vẽ đầu tiên.
                </p>
              </article>

              <article className="vlu-step-card">
                <span className="vlu-step-num">2</span>
                <h3>Vẽ layout Altium &amp; Đặt mạch gia công</h3>
                <p>
                  Sắp xếp khối mạch hợp lý, chạy kiểm tra DRC, rà soát lại kích thước chân linh kiện và xuất bộ file chuẩn gửi xưởng sản xuất PCB.
                </p>
              </article>

              <article className="vlu-step-card">
                <span className="vlu-step-num">3</span>
                <h3>Hàn mạch, đo nguồn &amp; Nạp firmware</h3>
                <p>
                  Hàn hoàn thiện linh kiện lên bo mạch, đo kiểm các mức nguồn 5V/3.3V, sau đó nạp chương trình STM32 và kiểm thử độ ổn định.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* FAQ Accordion (#f2f5ff) */}
        <section className="vlu-section vlu-section--ice" id="faq">
          <div className="vlu-container">
            <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 44px' }}>
              <h2 className="vlu-section-title">Câu hỏi hay gặp trước khi đăng ký</h2>
              <p className="vlu-section-lead" style={{ marginTop: 12 }}>
                Những thắc mắc phổ biến về đầu vào, cấu hình máy, chi phí linh kiện và cách hỗ trợ sửa lỗi mạch.
              </p>
            </div>

            <FaqAccordion items={faqItems} />
          </div>
        </section>

        {/* Final Conversion CTA on Golden-Amber Band (#febd25) */}
        <section className="vlu-amber-band" id="register">
          <div className="vlu-container">
            <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center' }}>
              <span className="vlu-flag-ribbon" style={{ marginBottom: 16 }}>
                Danh sách ưu tiên khai giảng
              </span>
              <h2
                style={{
                  fontSize: 'clamp(28px, 3.2vw, 40px)',
                  lineHeight: 1.22,
                  color: '#101129',
                  marginBottom: 16,
                }}
              >
                Nhận ưu đãi 30% và bộ thư viện Altium 3D tự biên soạn
              </h2>
              <p
                style={{
                  fontSize: 16.5,
                  lineHeight: 1.65,
                  color: '#1f2251',
                  marginBottom: 28,
                }}
              >
                Để lại email để nhận thông báo ngay khi mở lớp mới, kèm bộ thư viện linh kiện 3D Altium mà tôi thường dùng trong các dự án phần cứng thực tế.
              </p>

              <WaitlistForm />

              <div className="vlu-risk-row">
                <span>Không chia sẻ email cho bên thứ ba</span>
                <span>Không gửi tin rác</span>
                <span>Gửi kèm thư viện khi mở cổng</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
