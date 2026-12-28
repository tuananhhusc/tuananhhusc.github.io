import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import SiteFooter from '@/components/SiteFooter';
import { VluChevronRight } from '@/components/VluBrandEmblem';

export const metadata: Metadata = {
  title: '404 - Không Tìm Thấy Trang | NTABLP - Nguyễn Tuấn Anh',
  description:
    'Trang bạn đang tìm kiếm không tồn tại hoặc đã được di chuyển trên website NTABLP - Nguyễn Tuấn Anh.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <>
      <Navbar />

      <main id="main-content" tabIndex={-1} className="vlu-404-main">
        <div className="vlu-container" style={{ maxWidth: 920, textAlign: 'center' }}>
          <span className="vlu-flag-ribbon">Mã lỗi 404</span>

          <h1 className="vlu-404-code">404</h1>

          <h2 className="vlu-section-title" style={{ marginBottom: 14 }}>
            Đường dẫn này không tồn tại trên trang web
          </h2>

          <p className="vlu-section-lead" style={{ maxWidth: 600, margin: '0 auto' }}>
            Liên kết có thể đã được chuyển sang địa chỉ mới hoặc gõ thiếu ký tự. Bạn có thể chọn một trong các mục chính bên dưới:
          </p>

          <div className="vlu-404-grid">
            <Link href="/" className="vlu-404-card">
              <div>
                <span className="vlu-cat-label">Trang chính</span>
                <h3>Trang chủ NTABLP</h3>
                <p>
                  Hồ sơ kỹ sư Điện tử - Viễn thông (ĐH Khoa học Huế) và sinh viên Tâm lý học (ĐH Văn Lang).
                </p>
              </div>
              <span className="vlu-seemore-btn" style={{ fontSize: 14.5 }}>
                <span>Về trang chủ</span>
                <span className="vlu-seemore-arrow">
                  <VluChevronRight />
                </span>
              </span>
            </Link>

            <Link href="/psychology/" className="vlu-404-card">
              <div>
                <span className="vlu-cat-label">Đại học Văn Lang</span>
                <h3>Tâm lý học VLU</h3>
                <p>
                  Ghi chép học tập tại Khoa Xã hội và Nhân văn cùng hướng nghiên cứu cảm biến sinh học và HCI.
                </p>
              </div>
              <span className="vlu-seemore-btn" style={{ fontSize: 14.5 }}>
                <span>Mở trang Tâm lý học</span>
                <span className="vlu-seemore-arrow">
                  <VluChevronRight />
                </span>
              </span>
            </Link>

            <Link href="/course/" className="vlu-404-card">
              <div>
                <span className="vlu-cat-label">Đào tạo phần cứng</span>
                <h3>Khóa học kỹ thuật</h3>
                <p>
                  Lộ trình 8 tuần tự thiết kế bo mạch in Altium Designer và lập trình vi điều khiển STM32.
                </p>
              </div>
              <span className="vlu-seemore-btn" style={{ fontSize: 14.5 }}>
                <span>Xem khóa học</span>
                <span className="vlu-seemore-arrow">
                  <VluChevronRight />
                </span>
              </span>
            </Link>
          </div>

          <div className="vlu-hero-actions" style={{ justifyContent: 'center' }}>
            <Link href="/" className="vlu-flag-btn">
              Quay lại trang chủ
            </Link>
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
      </main>

      <SiteFooter />
    </>
  );
}
