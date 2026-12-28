import { Metadata } from 'next';
import Link from 'next/link';
import PsychologyNavbar from '@/components/PsychologyNavbar';
import SiteFooter from '@/components/SiteFooter';
import CopyEmailButton from '@/components/CopyEmailButton';
import { VluChevronRight, VluGeoCornerPattern } from '@/components/VluBrandEmblem';

export const metadata: Metadata = {
  title: 'Tâm Lý Học & Hướng Đi Liên Ngành | Nguyễn Tuấn Anh (NTABLP) - HUSC & VLU',
  description:
    'Ghi chép học tập ngành Tâm lý học tại Khoa Xã hội và Nhân văn, Trường Đại học Văn Lang (VLU) kết hợp nền tảng Điện tử - Viễn thông (ĐH Khoa học, ĐH Huế) của Nguyễn Tuấn Anh.',
  keywords: [
    'Tâm lý học Văn Lang',
    'Khoa Xã hội và Nhân văn VLU',
    'Đại học Khoa học Huế',
    'HUSC',
    'Tâm lý học nhận thức',
    'Nguyễn Tuấn Anh',
    'NTABLP',
    'Điện tử viễn thông',
    'Psychophysiology',
    'HRV Biofeedback',
    'HCI',
    'Đại học Văn Lang VLU',
  ],
  alternates: {
    canonical: 'https://ta.tuananhhusc.id.vn/psychology/',
    languages: {
      'vi-VN': 'https://ta.tuananhhusc.id.vn/psychology/',
    },
  },
  openGraph: {
    title: 'Tâm Lý Học & Hướng Đi Liên Ngành | Nguyễn Tuấn Anh (NTABLP) - HUSC & VLU',
    description:
      'Hành trình học ngành Tâm lý học tại Khoa Xã hội và Nhân văn (ĐH Văn Lang) kết hợp nền tảng Điện tử - Viễn thông (ĐH Khoa học Huế) — nghiên cứu cảm biến sinh học và tương tác người – máy.',
    url: 'https://ta.tuananhhusc.id.vn/psychology/',
    siteName: 'NTABLP • Nguyễn Tuấn Anh',
    locale: 'vi_VN',
    type: 'article',
    images: [
      {
        url: '/image/og-psychology.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'Tâm lý học từ góc nhìn người làm kỹ thuật — Nguyễn Tuấn Anh (HUSC & VLU)',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@ntablp',
    title: 'Tâm Lý Học & Hướng Đi Liên Ngành | Nguyễn Tuấn Anh (NTABLP)',
    description:
      'Ghi chép học tập ngành Tâm lý học tại Khoa Xã hội và Nhân văn (ĐH Văn Lang) kết hợp nền tảng Điện tử - Viễn thông (HUSC).',
    images: [
      {
        url: '/image/og-psychology.jpg',
        width: 1200,
        height: 630,
        alt: 'Tâm lý học từ góc nhìn người làm kỹ thuật — Nguyễn Tuấn Anh (HUSC & VLU)',
      },
    ],
  },
};

const psychologyJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      url: 'https://ta.tuananhhusc.id.vn/psychology/',
      name: 'Tâm lý học từ góc nhìn người làm kỹ thuật — Nguyễn Tuấn Anh (NTABLP)',
      inLanguage: 'vi-VN',
      dateModified: '2026-12-28',
      mainEntity: {
        '@id': 'https://ta.tuananhhusc.id.vn/#person',
      },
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
          name: 'Tâm lý học VLU',
          item: 'https://ta.tuananhhusc.id.vn/psychology/',
        },
      ],
    },
  ],
};

export default function PsychologyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(psychologyJsonLd) }}
      />
      <PsychologyNavbar />

      <main id="main-content" tabIndex={-1}>
        {/* Academic Navy Hero Band */}
        <section className="vlu-subpage-hero">
          <VluGeoCornerPattern stroke="#ffe2a9" position="top-right" />
          <div className="vlu-container">
            <div className="vlu-subpage-hero-grid">
              <div>
                <div className="vlu-hero-origin">
                  <span className="vlu-hero-origin-bar" aria-hidden="true" />
                  <span>Khoa Xã hội và Nhân văn — Trường Đại học Văn Lang</span>
                </div>

                <h1>
                  Tâm lý học từ góc nhìn người làm kỹ thuật
                  <span className="vlu-subpage-hero-sub">
                    Hành trình học song ngành: HUSC &amp; VLU
                  </span>
                </h1>

                <p>
                  Sau nền tảng toán lý, bán dẫn và xử lý tín hiệu tại Trường Đại học Khoa học, Đại học Huế (HUSC), tôi chọn học thêm ngành Tâm lý học tại Trường Đại học Văn Lang (VLU). Trang này ghi lại những mảng kiến thức tôi đang học, cách chúng nối với phần cứng nhúng và vài cuốn sách làm thay đổi cách tôi nhìn nhận con người.
                </p>

                <div className="vlu-hero-actions">
                  <a href="#vlu-study" className="vlu-flag-btn">
                    Những mảng kiến thức tại VLU
                  </a>
                  <a
                    href="/document/CV_Nguyen_Tuan_Anh_NTABLP.pdf"
                    download="CV_Nguyen_Tuan_Anh_NTABLP.pdf"
                    className="vlu-seemore-btn vlu-seemore-btn--light"
                    title="Tải CV Nguyễn Tuấn Anh (PDF)"
                  >
                    <span>Tải hồ sơ CV (PDF)</span>
                    <span className="vlu-seemore-arrow">
                      <VluChevronRight />
                    </span>
                  </a>
                </div>
              </div>

              {/* Clean Borderless Academic Ledger */}
              <aside className="vlu-academic-ledger" aria-label="Hồ sơ học thuật song ngành">
                <div className="vlu-ledger-row">
                  <span className="vlu-ledger-key">Kỹ thuật nền tảng</span>
                  <span className="vlu-ledger-val">Điện tử - Viễn thông — ĐH Khoa học, ĐH Huế</span>
                </div>
                <div className="vlu-ledger-row">
                  <span className="vlu-ledger-key">Ngành đang theo học</span>
                  <span className="vlu-ledger-val">Tâm lý học — Khoa Xã hội và Nhân văn (VLU)</span>
                </div>
                <div className="vlu-ledger-row">
                  <span className="vlu-ledger-key">Giá trị cốt lõi VLU</span>
                  <span className="vlu-ledger-val">Đạo đức — Ý chí — Sáng tạo</span>
                </div>
                <div className="vlu-ledger-row">
                  <span className="vlu-ledger-key">Hướng quan tâm</span>
                  <span className="vlu-ledger-val">Tâm sinh lý học, Biofeedback &amp; Calm Tech</span>
                </div>
                <div className="vlu-ledger-row">
                  <span className="vlu-ledger-key">Tôn chỉ sống</span>
                  <span className="vlu-ledger-val">A.M.D.G (Cho vinh danh Chúa hơn)</span>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Section 1: VLU Curriculum (#f5f6fc) */}
        <section className="vlu-section vlu-section--cool" id="vlu-study">
          <div className="vlu-container">
            <div className="vlu-faculties-layout">
              <div className="vlu-faculties-sticky">
                <h2 className="vlu-section-title">Ngành Tâm lý học tại Đại học Văn Lang</h2>
                <p>
                  Chương trình đào tạo tại Khoa Xã hội và Nhân văn giúp tôi tiếp cận tâm lý học một cách bài bản — từ cơ sở sinh học thần kinh, các học thuyết kinh điển đến phương pháp đo đạc định lượng và thực hành tham vấn, đặt trên hệ giá trị cốt lõi <strong>&quot;Đạo đức – Ý chí – Sáng tạo&quot;</strong> của nhà trường.
                </p>
                <a href="#interdisciplinary" className="vlu-seemore-btn">
                  <span>Xem điểm gặp với phần cứng</span>
                  <span className="vlu-seemore-arrow">
                    <VluChevronRight />
                  </span>
                </a>
              </div>

              <div className="vlu-domains-grid">
                <article className="vlu-domain-cell">
                  <span className="vlu-cat-label">Khối nền tảng</span>
                  <h3>Tâm lý học đại cương &amp; Lịch sử</h3>
                  <p>
                    Tìm hiểu bối cảnh ra đời và cách đặt vấn đề của các trường phái lớn: Phân tâm học, Hành vi học, Tâm lý học Nhân văn và Tâm lý học Nhận thức.
                  </p>
                </article>

                <article className="vlu-domain-cell">
                  <span className="vlu-cat-label">Cơ sở sinh học</span>
                  <h3>Sinh lý học thần kinh &amp; Hành vi</h3>
                  <p>
                    Cấu trúc chức năng não bộ, hệ thần kinh trung ương và tự chủ, cơ chế dẫn truyền xung thần kinh và ảnh hưởng của hệ nội tiết lên phản ứng cảm xúc.
                  </p>
                </article>

                <article className="vlu-domain-cell">
                  <span className="vlu-cat-label">Theo tiến trình sống</span>
                  <h3>Tâm lý học phát triển &amp; Xã hội</h3>
                  <p>
                    Những biến đổi tâm lý qua từng giai đoạn cuộc đời từ thơ ấu đến trưởng thành, cùng cách cá nhân tương tác, chịu ảnh hưởng và định vị mình trong tập thể.
                  </p>
                </article>

                <article className="vlu-domain-cell">
                  <span className="vlu-cat-label">Đo lường &amp; Thực hành</span>
                  <h3>Thống kê tâm lý &amp; Tham vấn</h3>
                  <p>
                    Thiết kế bảng hỏi và thực nghiệm, kiểm định số liệu định lượng (SPSS / Python), đọc hiểu thang đo chuẩn hóa và rèn kỹ năng lắng nghe trong tham vấn.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Golden-Amber Stepped Interdisciplinary Banner */}
        <section className="vlu-amber-band" id="interdisciplinary">
          <div className="vlu-container">
            <div className="vlu-amber-grid">
              <div className="vlu-amber-content">
                <h2>Điểm gặp giữa đo lường vi mạch và khoa học tâm trí</h2>
                <p>
                  Cảm xúc thường được coi là điều khó nắm bắt, nhưng cơ thể lại phản hồi rất rõ ràng qua biến thiên nhịp tim (HRV), độ dẫn điện da (GSR/EDA) và nhịp thở. Khi đặt kiến thức Điện tử - Viễn thông cạnh Tâm lý học, tôi có thêm công cụ để đo đạc khách quan và thiết kế phần cứng hỗ trợ người dùng điều hòa căng thẳng.
                </p>
                <div className="vlu-amber-actions">
                  <Link href="/#projects" className="vlu-flag-btn vlu-flag-btn--navy">
                    Xem các dự án phần cứng
                  </Link>
                </div>
              </div>

              <div className="vlu-amber-showcase-card">
                <VluGeoCornerPattern stroke="#febd25" position="top-right" />
                <span className="vlu-flag-ribbon vlu-flag-ribbon--amber">Ba mảng ứng dụng thực tế</span>
                <h3>Đo tín hiệu sinh học, giảm tải nhận thức &amp; công nghệ tĩnh lặng</h3>
                <p>
                  Thay vì tách rời hai chuyên ngành, tôi dùng kỹ thuật phần cứng để kiểm chứng những câu hỏi của tâm lý học — và dùng tâm lý học để định hướng cách thiết kế thiết bị.
                </p>
                <div className="vlu-amber-metrics">
                  <div>
                    <span className="vlu-amber-metric-val">Tâm sinh lý học</span>
                    <span className="vlu-amber-metric-desc">Đọc tín hiệu PPG (HRV/RMSSD) và độ dẫn điện da (GSR/EDA)</span>
                  </div>
                  <div>
                    <span className="vlu-amber-metric-val">Công thái học</span>
                    <span className="vlu-amber-metric-desc">Giảm quá tải nhận thức khi thao tác trên thiết bị kỹ thuật</span>
                  </div>
                  <div>
                    <span className="vlu-amber-metric-val">Calm Tech</span>
                    <span className="vlu-amber-metric-desc">Tối giản thông báo gây xao nhãng, tôn trọng nhịp tập trung tự nhiên</span>
                  </div>
                </div>
                <span className="vlu-stepped-notch-1" aria-hidden="true" />
                <span className="vlu-stepped-notch-2" aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>

        {/* Detailed 4 Convergence Domains (#f2f5ff) */}
        <section className="vlu-section vlu-section--ice" aria-label="Chi tiết 4 lĩnh vực quan tâm">
          <div className="vlu-container">
            <div className="vlu-psych-pillars-grid">
              <article className="vlu-psych-pillar-card">
                <div>
                  <span className="vlu-cat-label">Tâm sinh lý học</span>
                  <h3>Cảm biến nhúng đọc dấu hiệu căng thẳng</h3>
                  <p>
                    Dùng mạch tương tự độ nhiễu thấp để thu tín hiệu quang học PPG (tính chỉ số RMSSD từ chuỗi khoảng nhịp R-R) và biến thiên độ dẫn điện da (GSR/EDA), phản ánh mức độ kích hoạt của hệ thần kinh tự chủ.
                  </p>
                </div>
                <div className="vlu-spec-line">HRV (RMSSD) / GSR–EDA / PPG Sensor / Biofeedback</div>
              </article>

              <article className="vlu-psych-pillar-card">
                <div>
                  <span className="vlu-cat-label">Công thái học nhận thức</span>
                  <h3>Thiết kế phù hợp với giới hạn của não bộ</h3>
                  <p>
                    Nhiều sự cố vận hành không đến từ phần cứng hỏng mà do giao diện hiển thị quá nhiều tín hiệu cùng lúc. Hiểu Lý thuyết tải nhận thức (Cognitive Load Theory) giúp bố trí bảng điều khiển trực quan và giảm nhầm lẫn.
                  </p>
                </div>
                <div className="vlu-spec-line">Cognitive Load / Mental Model / Attention / Error Prevention</div>
              </article>

              <article className="vlu-psych-pillar-card">
                <div>
                  <span className="vlu-cat-label">Sức khỏe số</span>
                  <h3>Công nghệ tĩnh lặng (Calm Technology)</h3>
                  <p>
                    Nhiều ứng dụng hiện nay giữ chân người dùng bằng chuỗi thông báo liên tục, dễ gây mệt mỏi và gián đoạn giấc ngủ. Tôi quan tâm đến những thiết bị hiện diện nhẹ nhàng, chỉ lên tiếng khi thực sự cần thiết.
                  </p>
                </div>
                <div className="vlu-spec-line">Calm Tech / Digital Hygiene / Focus Support</div>
              </article>

              <article className="vlu-psych-pillar-card">
                <div>
                  <span className="vlu-cat-label">Đồng hành &amp; A.M.D.G</span>
                  <h3>Rèn kỹ năng lắng nghe không phán xét</h3>
                  <p>
                    Mạch điện có sơ đồ sửa lỗi rõ ràng, còn nỗi mệt mỏi của con người trước hết cần được lắng nghe trọn vẹn. Tôi rèn sự kiên nhẫn và thái độ tôn trọng câu chuyện của mỗi người trong tinh thần A.M.D.G.
                  </p>
                </div>
                <div className="vlu-spec-line">Active Listening / Empathy / A.M.D.G</div>
              </article>
            </div>
          </div>
        </section>

        {/* Section 3: Recommended Bookshelf (#ffffff) */}
        <section className="vlu-section vlu-section--white" id="bookshelf">
          <div className="vlu-container">
            <div className="vlu-split-head">
              <div className="vlu-split-head-left">
                <h2 className="vlu-section-title">Ba cuốn sách tôi hay mở lại</h2>
              </div>
              <div className="vlu-split-head-right">
                <p className="vlu-section-lead">
                  Mỗi cuốn mở ra một lát cắt khác nhau: ý nghĩa sống, cách não bộ ra quyết định và mối liên hệ giữa sang chấn tâm lý với cơ thể.
                </p>
              </div>
            </div>

            <div className="vlu-books-list">
              <article className="vlu-book-card">
                <div className="vlu-book-sidebar">
                  <div>
                    <span className="vlu-flag-ribbon">Liệu pháp ý nghĩa</span>
                    <p className="vlu-book-author">Viktor E. Frankl</p>
                  </div>
                  <div className="vlu-book-meta-list">
                    <span>Trường phái: Logotherapy</span>
                    <span>Xuất bản bản gốc: 1946</span>
                  </div>
                </div>
                <div className="vlu-book-main">
                  <h3>Đi Tìm Lẽ Sống (Man&apos;s Search for Meaning)</h3>
                  <p>
                    Bác sĩ tâm thần người Áo Viktor Frankl kể lại trải nghiệm sống sót qua trại tập trung và đặt nền móng cho Liệu pháp Ý nghĩa (Logotherapy): con người có thể chịu đựng gian khó khi tìm thấy một lý do đáng sống phía trước.
                  </p>
                  <ul className="vlu-project-points">
                    <li>Frankl nhiều lần nhắc lại câu của triết gia Friedrich Nietzsche: &quot;Người có một lý do để sống có thể chịu đựng được hầu hết mọi cách thức sống.&quot;</li>
                    <li>Giúp tôi nhìn rõ giá trị của thái độ sống tự do ngay cả khi không thể thay đổi hoàn cảnh bên ngoài.</li>
                  </ul>
                </div>
              </article>

              <article className="vlu-book-card">
                <div className="vlu-book-sidebar">
                  <div>
                    <span className="vlu-flag-ribbon vlu-flag-ribbon--navy">Tư duy hành vi</span>
                    <p className="vlu-book-author">Daniel Kahneman</p>
                  </div>
                  <div className="vlu-book-meta-list">
                    <span>Giải Nobel Kinh tế: 2002</span>
                    <span>Xuất bản: 2011</span>
                  </div>
                </div>
                <div className="vlu-book-main">
                  <h3>Tư Duy Nhanh Và Chậm (Thinking, Fast and Slow)</h3>
                  <p>
                    Tổng kết nhiều thập kỷ nghiên cứu cùng Amos Tversky về hai cơ chế vận hành của tư duy: Hệ thống 1 (nhanh, tự động, dựa vào trực giác) và Hệ thống 2 (chậm, có chủ đích, đòi hỏi nỗ lực nhận thức).
                  </p>
                  <ul className="vlu-project-points">
                    <li>Chỉ rõ hàng loạt thiên kiến nhận thức khiến ngay cả người làm kỹ thuật cũng dễ chủ quan khi đánh giá rủi ro.</li>
                    <li>Rất thực tế khi thiết kế giao diện: tôn trọng cách người dùng đọc hiểu tự nhiên thay vì gài bẫy chú ý.</li>
                  </ul>
                </div>
              </article>

              <article className="vlu-book-card">
                <div className="vlu-book-sidebar">
                  <div>
                    <span className="vlu-flag-ribbon">Sang chấn &amp; Cơ thể</span>
                    <p className="vlu-book-author">Bessel van der Kolk</p>
                  </div>
                  <div className="vlu-book-meta-list">
                    <span>Tâm thần học &amp; Thần kinh</span>
                    <span>Xuất bản: 2014</span>
                  </div>
                </div>
                <div className="vlu-book-main">
                  <h3>Sang Chấn Tâm Lý (The Body Keeps the Score)</h3>
                  <p>
                    Bác sĩ tâm thần Bessel van der Kolk phân tích cách trải nghiệm sang chấn làm thay đổi phản ứng của hệ thần kinh tự chủ — thể hiện trực tiếp qua nhịp thở nông, co cứng cơ bắp và mức độ cảnh giác kéo dài của cơ thể.
                  </p>
                  <ul className="vlu-project-points">
                    <li>Lý giải vì sao các phương pháp điều hòa nhịp thở và phản hồi sinh học (Biofeedback) giúp cơ thể lấy lại trạng thái an toàn.</li>
                    <li>Là một trong những tài liệu gợi cảm hứng trực tiếp cho nguyên mẫu phần cứng theo dõi HRV mà tôi đang tìm hiểu.</li>
                  </ul>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Section 4: Academic Dialogue (#f2f5ff) */}
        <section className="vlu-section vlu-section--ice" id="contact">
          <div className="vlu-container">
            <div className="vlu-contact-grid">
              <div className="vlu-contact-intro">
                <h2 className="vlu-section-title">Cùng trao đổi về Tâm lý học &amp; Công nghệ</h2>
                <p>
                  Nếu bạn cũng đang học tại Đại học Văn Lang, là đồng môn Đại học Khoa học Huế, hoặc quan tâm đến cảm biến sinh học và tương tác người – máy, cứ nhắn cho tôi qua email hoặc các kênh bên cạnh.
                </p>
                <div className="vlu-contact-actions">
                  <a href="mailto:tuananhqhvl777@gmail.com" className="vlu-flag-btn">
                    Gửi email trao đổi
                  </a>
                  <CopyEmailButton />
                  <Link href="/" className="vlu-seemore-btn">
                    <span>Về trang chủ NTABLP</span>
                    <span className="vlu-seemore-arrow">
                      <VluChevronRight />
                    </span>
                  </Link>
                </div>
              </div>

              <div className="vlu-directory-list">
                <a
                  href="https://amdg-ad-majorem-dei-gloriam.notion.site/30501?v=a6d58564694e83b2aaf108ac39b94ef4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vlu-directory-row"
                >
                  <span className="vlu-directory-title">Blog Triết lý AMDG</span>
                  <span className="vlu-directory-sub">Notion</span>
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
                  href="https://www.facebook.com/ntablp/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vlu-directory-row"
                >
                  <span className="vlu-directory-title">Facebook NTABLP</span>
                  <span className="vlu-directory-sub">Kết nối</span>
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
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
