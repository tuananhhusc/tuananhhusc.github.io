import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import SiteFooter from '@/components/SiteFooter';
import CopyEmailButton from '@/components/CopyEmailButton';
import { VluChevronRight, VluGeoCornerPattern } from '@/components/VluBrandEmblem';

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main id="main-content" tabIndex={-1}>
        {/* ================================================================
            HERO: Pure Cinematic Architectural Stage
           ================================================================ */}
        <section className="vlu-hero" id="home">
          <Image
            src="/image/hero-image.webp"
            alt="Kiến trúc kinh điển mang tinh thần A.M.D.G — Nguyễn Tuấn Anh"
            fill
            preload
            sizes="100vw"
            className="vlu-hero-bg"
          />
          <div className="vlu-hero-scrim" aria-hidden="true" />

          <div className="vlu-hero-inner">
            <div className="vlu-hero-copy">
              <div className="vlu-hero-origin">
                <span className="vlu-hero-origin-bar" aria-hidden="true" />
                <span>Điện tử - Viễn thông (HUSC) &amp; Tâm lý học (VLU)</span>
              </div>

              <h1 className="vlu-hero-title">Nguyễn Tuấn Anh</h1>

              <p className="vlu-hero-subtitle">
                Tôi thiết kế bo mạch PCB, lập trình vi điều khiển và hiện theo học ngành Tâm lý học tại Đại học Văn Lang — để hiểu cả đường đi của tín hiệu điện lẫn cách con người thực sự cảm nhận công nghệ.
              </p>

              <div className="vlu-hero-actions">
                <a href="#about" className="vlu-flag-btn">
                  Đọc câu chuyện của tôi
                </a>
                <a
                  href="/document/CV_Nguyen_Tuan_Anh_NTABLP.pdf"
                  download="CV_Nguyen_Tuan_Anh_NTABLP.pdf"
                  className="vlu-seemore-btn vlu-seemore-btn--light"
                  title="Tải Hồ sơ Năng lực / CV Nguyễn Tuấn Anh (PDF)"
                >
                  <span>Tải hồ sơ CV (PDF)</span>
                  <span className="vlu-seemore-arrow">
                    <VluChevronRight />
                  </span>
                </a>
              </div>
            </div>

            <div className="vlu-hero-footnote" aria-label="Thông tin học thuật tóm tắt">
              <strong>NTABLP • A.M.D.G</strong>
              <span>ĐH Khoa học, ĐH Huế</span>
              <br />
              <span>ĐH Văn Lang, TP.HCM</span>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 1: Overlapping Navy Callout + Clean Portrait
           ================================================================ */}
        <section className="vlu-section vlu-section--white" id="about">
          <div className="vlu-container">
            <div className="vlu-intro-grid">
              <div className="vlu-intro-photo-frame">
                <Image
                  src="/image/profile.webp"
                  alt="Chân dung Nguyễn Tuấn Anh — Kỹ sư Điện tử - Viễn thông (HUSC) và Sinh viên Tâm lý học (VLU)"
                  width={2048}
                  height={2048}
                  sizes="(max-width: 960px) 90vw, 48vw"
                />
              </div>

              <div className="vlu-intro-body">
                <div className="vlu-overlap-title-box">
                  <VluGeoCornerPattern stroke="#ffffff" position="top-right" />
                  <h2>Từ bàn đo dao động ký ở Huế đến giảng đường Tâm lý học tại Văn Lang</h2>
                </div>

                <div className="vlu-intro-paragraphs">
                  <p>
                    Tôi là <strong>Nguyễn Tuấn Anh</strong>. Nền tảng kỹ thuật của tôi được rèn tại <strong>Trường Đại học Khoa học, Đại học Huế (HUSC)</strong>, ngành <strong>Công nghệ kỹ thuật Điện tử - Viễn thông</strong> (Khoa Điện, Điện tử và Công nghệ vật liệu). Công việc quen thuộc mỗi ngày là ngồi bên mỏ hàn, đọc datasheet linh kiện, vẽ mạch in nhiều lớp và bắt từng dạng xung nhiễu trên máy hiện sóng.
                  </p>
                  <p>
                    Làm phần cứng đủ lâu, tôi nhận ra một nghịch lý: có những thiết bị chạy đúng từng thông số điện áp, nhưng lại khiến người sử dụng mệt mỏi hoặc căng thẳng. Câu hỏi đó đưa tôi đến với ngành <strong>Tâm lý học tại Khoa Xã hội và Nhân văn, Trường Đại học Văn Lang (VLU)</strong>. Với tôn chỉ <strong>A.M.D.G</strong> (<em>Ad Majorem Dei Gloriam</em> — Cho vinh danh Chúa hơn), tôi muốn mỗi sản phẩm mình làm ra vừa chính xác về kỹ thuật, vừa tử tế và hữu ích với con người.
                  </p>
                </div>

                <div className="vlu-bio-credentials">
                  <div>
                    <span className="vlu-bio-cred-label">Nền tảng kỹ thuật</span>
                    <span className="vlu-bio-cred-val">Điện tử - Viễn thông (HUSC)</span>
                  </div>
                  <div>
                    <span className="vlu-bio-cred-label">Đang theo học</span>
                    <span className="vlu-bio-cred-val">Tâm lý học — ĐH Văn Lang</span>
                  </div>
                  <div>
                    <span className="vlu-bio-cred-label">Chuyên môn phần cứng</span>
                    <span className="vlu-bio-cred-val">Altium PCB, STM32, ESP32, LoRa</span>
                  </div>
                  <div>
                    <span className="vlu-bio-cred-label">Hướng quan tâm</span>
                    <span className="vlu-bio-cred-val">Tâm sinh lý học, Cảm biến sinh học, HCI</span>
                  </div>
                </div>

                <a
                  href="https://amdg-ad-majorem-dei-gloriam.notion.site/30501?v=a6d58564694e83b2aaf108ac39b94ef4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vlu-seemore-btn"
                >
                  <span>Đọc ghi chép trên Blog AMDG</span>
                  <span className="vlu-seemore-arrow">
                    <VluChevronRight />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 2: Borderless Crimson Principles + Stepped Navy Stats
           ================================================================ */}
        <section aria-label="Nguyên tắc làm việc và dấu mốc thực tế">
          <div className="vlu-crimson-band">
            <VluGeoCornerPattern stroke="#ffe2a9" position="top-right" />
            <div className="vlu-container" style={{ position: 'relative', zIndex: 1 }}>
              <div className="vlu-split-head">
                <div className="vlu-split-head-left">
                  <h2 className="vlu-section-title">Bốn nguyên tắc tôi giữ trong công việc</h2>
                </div>
                <div className="vlu-split-head-right">
                  <p className="vlu-section-lead">
                    Mạch điện sai một đường mass thì toàn hệ thống nhiễu; cách sống và cách làm nghề cũng cần những nguyên tắc rõ ràng như vậy.
                  </p>
                </div>
              </div>

              <div className="vlu-values-grid">
                <article className="vlu-value-col">
                  <h3>Chặt chẽ từ bản vẽ</h3>
                  <p>
                    Tính kỹ dòng tải, thoát nhiệt, mặt mass liền mạch và lọc nhiễu ngay từ bước vẽ sơ đồ nguyên lý — thay vì chờ mạch chạy lỗi rồi mới vá bằng dây câu.
                  </p>
                </article>

                <article className="vlu-value-col">
                  <h3>Hiểu sát phần cứng</h3>
                  <p>
                    Viết firmware sát thanh ghi và ngoại vi trên STM32/ESP32 cùng FreeRTOS, kiểm soát nguồn nuôi và dòng ngủ sâu thay vì chỉ ghép thư viện sẵn có.
                  </p>
                </article>

                <article className="vlu-value-col">
                  <h3>Đặt người dùng làm gốc</h3>
                  <p>
                    Học Tâm lý học giúp tôi nhìn rõ giới hạn chú ý và phản ứng căng thẳng của não bộ, để thiết bị trở nên dễ dùng và bớt làm phiền người sử dụng.
                  </p>
                </article>

                <article className="vlu-value-col">
                  <h3>Sống chậm trong A.M.D.G</h3>
                  <p>
                    Ghi chép lại cả những lần thiết kế sai lẫn bài học thực tế để chia sẻ minh bạch cho người đi sau, giữ sự bình tĩnh trước áp lực tiến độ.
                  </p>
                </article>
              </div>
            </div>
          </div>

          <div className="vlu-stats-split">
            <div className="vlu-stats-left">
              <h3>Muốn tự vẽ mạch và lập trình bo mạch chạy thật?</h3>
              <p>
                Tôi hệ thống lại quy trình thực hành Altium Designer và STM32 thành lộ trình 8 tuần dành cho sinh viên kỹ thuật muốn bắt tay làm sản phẩm hoàn chỉnh.
              </p>
              <div style={{ marginTop: 8 }}>
                <Link href="/course/" className="vlu-seemore-btn vlu-seemore-btn--light">
                  <span>Xem chi tiết khóa học</span>
                  <span className="vlu-seemore-arrow">
                    <VluChevronRight />
                  </span>
                </Link>
              </div>
            </div>

            <div className="vlu-stats-right">
              <div className="vlu-stat-item">
                <div className="vlu-stat-num">20+</div>
                <div className="vlu-stat-label">
                  Bo mạch PCB và nguyên mẫu phần cứng đã thiết kế, hàn và đo kiểm
                </div>
              </div>

              <div className="vlu-stat-item">
                <div className="vlu-stat-num">02</div>
                <div className="vlu-stat-label">
                  Môi trường đào tạo: Điện tử - Viễn thông (HUSC) &amp; Tâm lý học (VLU)
                </div>
              </div>

              <div className="vlu-stat-item">
                <div className="vlu-stat-num">8 Tuần</div>
                <div className="vlu-stat-label">
                  Lộ trình thực hành từ chọn linh kiện đến hàn mạch và nạp code STM32
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 3: Technical Competencies
           ================================================================ */}
        <section className="vlu-section vlu-section--cool" id="skills">
          <div className="vlu-container">
            <div className="vlu-faculties-layout">
              <div className="vlu-faculties-sticky">
                <h2 className="vlu-section-title">Chuyên môn Điện tử &amp; Hệ thống Nhúng</h2>
                <p>
                  Bốn mảng kỹ thuật tôi làm việc thường xuyên nhất — từ thiết kế mạch in vật lý, lập trình vi điều khiển, truyền thông vô tuyến đến phân tích tín hiệu số.
                </p>
                <Link href="/course/" className="vlu-flag-btn">
                  Xem lộ trình đào tạo
                </Link>
              </div>

              <div className="vlu-domains-grid">
                <article className="vlu-domain-cell">
                  <span className="vlu-domain-icon" aria-hidden="true">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <rect x="4" y="4" width="16" height="16" rx="2" />
                      <rect x="9" y="9" width="6" height="6" />
                      <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3" />
                    </svg>
                  </span>
                  <h3>Thiết kế mạch in &amp; Phần cứng (EDA)</h3>
                  <p>
                    Vẽ sơ đồ nguyên lý và bố trí mạch in 2 đến 4 lớp trên Altium Designer và KiCad. Chú trọng đường đi dòng hồi tiếp (return path), phối hợp trở kháng cao tần và đặt tụ lọc nguồn sát chân IC.
                  </p>
                  <div className="vlu-spec-line">
                    Altium Designer / KiCad / Multi-layer PCB / SMD / EMC–EMI
                  </div>
                </article>

                <article className="vlu-domain-cell">
                  <span className="vlu-domain-icon" aria-hidden="true">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <polyline points="16 18 22 12 16 6" />
                      <polyline points="8 6 2 12 8 18" />
                      <line x1="14" y1="4" x2="10" y2="20" />
                    </svg>
                  </span>
                  <h3>Vi điều khiển &amp; Hệ thống nhúng RTOS</h3>
                  <p>
                    Lập trình dòng chip ARM Cortex-M (STM32) và ESP32 bằng C/C++. Khai thác trực tiếp DMA, ngắt Timer, ADC và chia tác vụ rõ ràng trên FreeRTOS để mạch chạy ổn định dài ngày.
                  </p>
                  <div className="vlu-spec-line">
                    STM32 / ESP32 / FreeRTOS / UART–SPI–I2C–CAN / Low-Power
                  </div>
                </article>

                <article className="vlu-domain-cell">
                  <span className="vlu-domain-icon" aria-hidden="true">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <path d="M5 12.55a11 11 0 0 1 14.08 0" />
                      <path d="M1.42 9a16 16 0 0 1 21.16 0" />
                      <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
                      <circle cx="12" cy="20" r="1" fill="currentColor" />
                    </svg>
                  </span>
                  <h3>Truyền thông vô tuyến &amp; Mạng cảm biến</h3>
                  <p>
                    Thiết kế node thu phát Sub-GHz tầm xa băng tần 433 MHz với công suất tiêu thụ thấp, tính toán mạch phối hợp ăng-ten 50 Ω và truyền gói tin cảm biến về máy chủ qua giao thức MQTT.
                  </p>
                  <div className="vlu-spec-line">
                    LoRa / LoRaWAN / MQTT / BLE–WiFi / RF 50 Ω
                  </div>
                </article>

                <article className="vlu-domain-cell">
                  <span className="vlu-domain-icon" aria-hidden="true">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                    </svg>
                  </span>
                  <h3>Xử lý tín hiệu số &amp; Phân tích dữ liệu</h3>
                  <p>
                    Mô phỏng đáp ứng tần số của bộ lọc số (FIR/IIR) trên MATLAB và Python trước khi chuyển sang mã C chạy thời gian thực trên vi điều khiển, ứng dụng trong lọc nhiễu tín hiệu cảm biến.
                  </p>
                  <div className="vlu-spec-line">
                    Embedded C/C++ / Python / MATLAB–Simulink / STM32Cube / Git
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 4: Hardware Dossiers Grid
           ================================================================ */}
        <section className="vlu-section vlu-section--white" id="projects">
          <div className="vlu-container">
            <div className="vlu-split-head">
              <div className="vlu-split-head-left">
                <h2 className="vlu-section-title">Ba dự án phần cứng tiêu biểu</h2>
              </div>
              <div className="vlu-split-head-right">
                <p className="vlu-section-lead">
                  Mỗi nguyên mẫu đều đi qua đủ bốn chặng: tính toán mạch nguyên lý, đặt gia công PCB, tự hàn linh kiện dán và đo kiểm ngoài hiện trường.
                </p>
              </div>
            </div>

            <div className="vlu-projects-grid">
              <article className="vlu-project-card">
                <div>
                  <span className="vlu-flag-ribbon">Giám sát môi trường</span>
                  <h3>Trạm Quan Trắc Môi Trường Chạy Pin Năng Lượng Mặt Trời</h3>
                  <p>
                    Thiết bị đặt ngoài trời đo nhiệt độ, độ ẩm và bụi mịn PM2.5 theo chu kỳ. Để kéo dài thời gian chạy pin, mạch dùng MOSFET ngắt hoàn toàn nguồn khối cảm biến trước khi ESP32 vào chế độ ngủ sâu (Deep-sleep).
                  </p>
                  <ul className="vlu-project-points">
                    <li>Bo mạch 2 lớp kích thước 70×50 mm đặt trong vỏ hộp kín bụi nước chuẩn IP65.</li>
                    <li>Dòng chờ toàn mạch giảm xuống mức vài chục µA khi ngắt tải cảm biến.</li>
                    <li>Tự động gửi cảnh báo qua Telegram Bot khi chỉ số bụi vượt ngưỡng cài đặt.</li>
                  </ul>
                </div>
                <div className="vlu-project-footer-spec">
                  ESP32 / FreeRTOS / MQTT TLS / Solar + Li-ion
                </div>
              </article>

              <article className="vlu-project-card">
                <div>
                  <span className="vlu-flag-ribbon vlu-flag-ribbon--navy">Thu thập tín hiệu</span>
                  <h3>Bo Mạch Đọc Tín Hiệu Tương Tự Biên Độ Nhỏ (mV)</h3>
                  <p>
                    Mạch tiền khuếch đại chuyên đọc tín hiệu cảm biến sinh học và công nghiệp vốn rất dễ bị nhấn chìm bởi nhiễu nguồn lưới 50 Hz. Toàn bộ vùng tương tự được tách mặt mass và cấp nguồn cách ly riêng.
                  </p>
                  <ul className="vlu-project-points">
                    <li>Khuếch đại vi sai CMRR cao kết hợp tầng lọc thông dải tích cực triệt nhiễu 50 Hz.</li>
                    <li>Cách ly nguồn DC-DC giảm thiểu nhiễu vòng mass (ground loop) và tăng an toàn đo.</li>
                    <li>Đẩy luồng mẫu ADC tốc độ ổn định lên máy tính qua cổng USB CDC.</li>
                  </ul>
                </div>
                <div className="vlu-project-footer-spec">
                  STM32 Cortex-M4 / Altium 2-Layer / Active Bandpass
                </div>
              </article>

              <article className="vlu-project-card">
                <div>
                  <span className="vlu-flag-ribbon">Truyền thông LoRa</span>
                  <h3>Node Thu Phát LoRa 433 MHz Cho Khu Vực Che Chắn</h3>
                  <p>
                    Giải bài toán truyền dữ liệu cảm biến ở nơi không có WiFi hoặc sóng 4G chập chờn. Nhờ điều chế trải phổ CSS của IC Semtech SX1278, node vẫn giải điều chế được gói tin dưới mức nhiễu nền (SNR âm).
                  </p>
                  <ul className="vlu-project-points">
                    <li>Đường truyền RF tính toán trở kháng chuẩn 50 Ω trên nền FR-4 hạn chế phản xạ sóng.</li>
                    <li>Cự ly đo thực tế đạt khoảng 2,5 km trong môi trường nhà cửa che chắn.</li>
                    <li>Điều chỉnh linh hoạt hệ số trải phổ SF7 – SF12 theo cự ly và tốc độ gói tin.</li>
                  </ul>
                </div>
                <div className="vlu-project-footer-spec">
                  Semtech SX1278 / 433 MHz / 50 Ω Microstrip / Star Network
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 5: Golden-Amber Stepped Interdisciplinary Banner
           ================================================================ */}
        <section className="vlu-amber-band" id="psychology">
          <div className="vlu-container">
            <div className="vlu-amber-grid">
              <div className="vlu-amber-content">
                <h2>Vì sao một kỹ sư phần cứng lại đi học Tâm lý học?</h2>
                <p>
                  Căng thẳng không chỉ nằm trong suy nghĩ — nó để lại dấu vết sinh học đo được ngay trên nhịp tim và độ dẫn điện của làn da. Tại Khoa Xã hội và Nhân văn (ĐH Văn Lang), tôi tìm cách đưa kỹ thuật cảm biến nhúng vào việc theo dõi căng thẳng và hỗ trợ tự điều hòa cảm xúc.
                </p>
                <div className="vlu-amber-actions">
                  <Link href="/psychology/" className="vlu-flag-btn vlu-flag-btn--navy">
                    Đọc hành trình Tâm lý học tại VLU
                  </Link>
                </div>
              </div>

              <div className="vlu-amber-showcase-card">
                <VluGeoCornerPattern stroke="#febd25" position="top-right" />
                <span className="vlu-flag-ribbon vlu-flag-ribbon--amber">Hướng nghiên cứu liên ngành</span>
                <h3>Nguyên mẫu Phản hồi Sinh học (Biofeedback) Hỗ trợ Điều hòa Căng thẳng</h3>
                <p>
                  Kết hợp vi điều khiển công suất thấp (STM32/ESP32) với cảm biến quang học PPG và điện cực đo da để theo dõi biến thiên nhịp tim, sau đó dẫn nhịp thở chậm bằng phản hồi rung nhẹ trên tay.
                </p>
                <div className="vlu-amber-metrics">
                  <div>
                    <span className="vlu-amber-metric-val">HRV / RMSSD</span>
                    <span className="vlu-amber-metric-desc">Tính từ chuỗi khoảng nhịp R-R liên tiếp, phản ánh hoạt động phó giao cảm</span>
                  </div>
                  <div>
                    <span className="vlu-amber-metric-val">GSR / EDA</span>
                    <span className="vlu-amber-metric-desc">Đo biến đổi độ dẫn điện da khi hệ thần kinh giao cảm kích thích</span>
                  </div>
                  <div>
                    <span className="vlu-amber-metric-val">Thở cộng hưởng</span>
                    <span className="vlu-amber-metric-desc">Gợi nhịp hít thở chậm quanh 6 nhịp/phút qua rung xúc giác dịu nhẹ</span>
                  </div>
                </div>
                <span className="vlu-stepped-notch-1" aria-hidden="true" />
                <span className="vlu-stepped-notch-2" aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 6: Academic Ideals Pair
           ================================================================ */}
        <section className="vlu-section vlu-section--ice">
          <div className="vlu-container">
            <div className="vlu-split-head">
              <div className="vlu-split-head-left">
                <h2 className="vlu-section-title">Hai mái trường, một điểm gặp nhau</h2>
              </div>
              <div className="vlu-split-head-right">
                <p className="vlu-section-lead">
                  Một bên cho tôi cách đặt câu hỏi chính xác bằng toán và mạch điện; một bên cho tôi cách lắng nghe con người trước khi nghĩ đến giải pháp.
                </p>
              </div>
            </div>

            <div className="vlu-ideals-top">
              <div className="vlu-authority-card vlu-authority-card--navy">
                <VluGeoCornerPattern stroke="#ffffff" position="bottom-right" />
                <div className="vlu-authority-card-content">
                  <h3>Trường Đại học Khoa học, Đại học Huế (HUSC)</h3>
                  <p>
                    Tại Khoa Điện, Điện tử và Công nghệ vật liệu, tôi được học cách nhìn thẳng vào bản chất vật lý của tín hiệu, không ngại sửa lỗi từng chân linh kiện và tôn trọng độ tin cậy thực tế của mỗi thiết bị trước khi xuất xưởng.
                  </p>
                </div>
              </div>

              <div className="vlu-authority-card vlu-authority-card--crimson">
                <VluGeoCornerPattern stroke="#ffffff" position="bottom-right" />
                <div className="vlu-authority-card-content">
                  <h3>Trường Đại học Văn Lang (VLU) &amp; Tinh thần A.M.D.G</h3>
                  <p>
                    Tại Khoa Xã hội và Nhân văn, hệ giá trị cốt lõi &quot;Đạo đức – Ý chí – Sáng tạo&quot; của Văn Lang gặp gỡ tinh thần A.M.D.G mà tôi theo đuổi: học để hiểu người hơn, làm việc tử tế hơn và để tri thức phục vụ điều tốt đẹp.
                  </p>
                </div>
              </div>
            </div>

            {/* Quiet 4-Column Index into Deep Psychology Page */}
            <div className="vlu-focus-index">
              <Link href="/psychology/#vlu-study" className="vlu-focus-index-item">
                <h3>Nhận thức &amp; Thần kinh</h3>
                <p>Sự chú ý, trí nhớ, quá tải thông tin và tình trạng kiệt sức (Burnout) ở người làm kỹ thuật.</p>
              </Link>
              <Link href="/psychology/#interdisciplinary" className="vlu-focus-index-item">
                <h3>Tâm sinh lý học</h3>
                <p>Quan sát phản ứng căng thẳng qua chỉ số HRV (RMSSD) và độ dẫn điện da (GSR/EDA).</p>
              </Link>
              <Link href="/psychology/#interdisciplinary" className="vlu-focus-index-item">
                <h3>Tương tác Người – Máy</h3>
                <p>Thiết kế công nghệ tĩnh lặng, tránh vòng lặp kích thích Dopamine và giữ sự tập trung.</p>
              </Link>
              <Link href="/psychology/#bookshelf" className="vlu-focus-index-item">
                <h3>Tủ sách Tâm lý học</h3>
                <p>Ghi chú cá nhân từ những cuốn sách nền tảng của Viktor Frankl, Daniel Kahneman và Bessel van der Kolk.</p>
              </Link>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 7: Journal & Field Notes
           ================================================================ */}
        <section className="vlu-section vlu-section--white" id="blog-insights">
          <div className="vlu-container">
            <div className="vlu-split-head">
              <div className="vlu-split-head-left">
                <h2 className="vlu-section-title">Nhật ký kỹ thuật &amp; Suy tư AMDG</h2>
              </div>
              <div>
                <a
                  href="https://amdg-ad-majorem-dei-gloriam.notion.site/30501?v=a6d58564694e83b2aaf108ac39b94ef4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vlu-seemore-btn"
                >
                  <span>Đọc toàn bộ trên Notion</span>
                  <span className="vlu-seemore-arrow">
                    <VluChevronRight />
                  </span>
                </a>
              </div>
            </div>

            <div className="vlu-news-layout">
              <article className="vlu-news-featured">
                <VluGeoCornerPattern stroke="#ffe2a9" position="bottom-right" />
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <span className="vlu-flag-ribbon">Đức tin &amp; Cuộc sống</span>
                  <h3>Lắng Nghe Tiếng Chúa Giữa Những Dòng Code Và Mạch Điện</h3>
                  <p>
                    Có những tối mạch cấp nguồn mãi không lên, lỗi firmware tìm suốt mấy tiếng vẫn bặt vô âm tín. Bài viết ghi lại cách tôi học dừng lại vài phút giữa guồng áp lực, giữ lòng bình tĩnh và nhìn lại lý do mình chọn công việc này.
                  </p>
                </div>
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <a
                    href="https://amdg-ad-majorem-dei-gloriam.notion.site/30501?v=a6d58564694e83b2aaf108ac39b94ef4"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="vlu-seemore-btn vlu-seemore-btn--light"
                  >
                    <span>Đọc bài viết này</span>
                    <span className="vlu-seemore-arrow">
                      <VluChevronRight />
                    </span>
                  </a>
                </div>
              </article>

              <div className="vlu-news-list">
                <article className="vlu-news-row">
                  <span className="vlu-cat-label">Tự học điện tử</span>
                  <a
                    href="https://amdg-ad-majorem-dei-gloriam.notion.site/30501?v=a6d58564694e83b2aaf108ac39b94ef4"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="vlu-news-link-heading"
                  >
                    <h3>Lộ Trình Học Điện Tử - Viễn Thông Cho Người Mới Bắt Đầu</h3>
                  </a>
                  <p>
                    Nên học gì trước giữa giải tích mạch, đọc datasheet, hàn linh kiện và lập trình vi điều khiển để đi chắc từng bước mà không bị quá tải.
                  </p>
                </article>

                <article className="vlu-news-row">
                  <span className="vlu-cat-label">Kinh nghiệm PCB</span>
                  <a
                    href="https://amdg-ad-majorem-dei-gloriam.notion.site/30501?v=a6d58564694e83b2aaf108ac39b94ef4"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="vlu-news-link-heading"
                  >
                    <h3>Những Lỗi &quot;Xương Máu&quot; Khi Thiết Kế Bo Mạch PCB Đầu Tay</h3>
                  </a>
                  <p>
                    Tính thiếu độ rộng đường nguồn, quên đặt tụ bypass sát chân IC hay nhầm thứ tự chân linh kiện — tổng hợp những lỗi hay gặp nhất trước khi xuất Gerber.
                  </p>
                </article>

                <article className="vlu-news-row">
                  <span className="vlu-cat-label">Tâm lý học Văn Lang</span>
                  <Link href="/psychology/" className="vlu-news-link-heading">
                    <h3>Khi Kỹ Sư Phần Cứng Ngồi Giảng Đường Tâm Lý Học</h3>
                  </Link>
                  <p>
                    Những điều tôi học được tại Đại học Văn Lang về cách não bộ xử lý căng thẳng, thói quen số và cách ứng dụng vào thiết kế phần cứng.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 8: Pre-Footer Contact & Directory
           ================================================================ */}
        <section className="vlu-section vlu-section--ice" id="contact">
          <div className="vlu-container">
            <div className="vlu-contact-grid">
              <div className="vlu-contact-intro">
                <h2 className="vlu-section-title">Trò chuyện hoặc cùng làm một điều hay</h2>
                <p>
                  Nếu bạn cần trao đổi về thiết kế mạch PCB, lập trình nhúng STM32/ESP32, đề tài giao thoa giữa cảm biến sinh học và tâm lý học, hay đơn giản là đồng môn HUSC – VLU muốn kết nối, hãy gửi cho tôi một email.
                </p>
                <div className="vlu-contact-actions">
                  <a href="mailto:tuananhqhvl777@gmail.com" className="vlu-flag-btn">
                    tuananhqhvl777@gmail.com
                  </a>
                  <CopyEmailButton />
                  <a
                    href="/document/CV_Nguyen_Tuan_Anh_NTABLP.pdf"
                    download="CV_Nguyen_Tuan_Anh_NTABLP.pdf"
                    className="vlu-seemore-btn"
                    title="Tải CV Nguyễn Tuấn Anh (PDF)"
                  >
                    <span>Tải CV / Hồ sơ (PDF)</span>
                    <span className="vlu-seemore-arrow">
                      <VluChevronRight />
                    </span>
                  </a>
                </div>
              </div>

              <div className="vlu-directory-list" aria-label="Danh mục kênh kết nối chính thức">
                <a
                  href="/document/CV_Nguyen_Tuan_Anh_NTABLP.pdf"
                  download="CV_Nguyen_Tuan_Anh_NTABLP.pdf"
                  className="vlu-directory-row"
                >
                  <span className="vlu-directory-title">Hồ sơ năng lực / CV (PDF)</span>
                  <span className="vlu-directory-sub">Tải bản chính thức</span>
                  <span className="vlu-directory-plus" aria-hidden="true">+</span>
                </a>
                <a
                  href="https://ta.tuananhhusc.id.vn/ntashop/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vlu-directory-row"
                >
                  <span className="vlu-directory-title">Website NTAShop</span>
                  <span className="vlu-directory-sub">Cửa hàng chính thức</span>
                  <span className="vlu-directory-plus" aria-hidden="true">+</span>
                </a>
                <a
                  href="https://shopee.vn/ntablp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vlu-directory-row"
                >
                  <span className="vlu-directory-title">Gian hàng Shopee</span>
                  <span className="vlu-directory-sub">shopee.vn/ntablp</span>
                  <span className="vlu-directory-plus" aria-hidden="true">+</span>
                </a>
                <a
                  href="https://www.facebook.com/ntablp/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vlu-directory-row"
                >
                  <span className="vlu-directory-title">Facebook NTABLP</span>
                  <span className="vlu-directory-sub">Cập nhật thường ngày</span>
                  <span className="vlu-directory-plus" aria-hidden="true">+</span>
                </a>
                <a
                  href="https://youtube.com/@ntablp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vlu-directory-row"
                >
                  <span className="vlu-directory-title">YouTube Channel</span>
                  <span className="vlu-directory-sub">@ntablp</span>
                  <span className="vlu-directory-plus" aria-hidden="true">+</span>
                </a>
                <a
                  href="https://open.spotify.com/show/1CJ734ibjh3QUkYg8kS63b"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vlu-directory-row"
                >
                  <span className="vlu-directory-title">Spotify Podcast</span>
                  <span className="vlu-directory-sub">Góc chia sẻ &amp; lắng nghe</span>
                  <span className="vlu-directory-plus" aria-hidden="true">+</span>
                </a>
                <a
                  href="https://www.tiktok.com/@ntablp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vlu-directory-row"
                >
                  <span className="vlu-directory-title">TikTok @ntablp</span>
                  <span className="vlu-directory-sub">Video ngắn</span>
                  <span className="vlu-directory-plus" aria-hidden="true">+</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
