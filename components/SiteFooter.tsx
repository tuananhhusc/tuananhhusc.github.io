import Link from 'next/link';
import { VluBrandShield } from './VluBrandEmblem';

export default function SiteFooter() {
  return (
    <footer className="vlu-footer">
      <div className="vlu-container">
        <h2 className="sr-only">Thông tin liên hệ và điều hướng chân trang</h2>

        <div className="vlu-footer-top">
          <Link href="/" className="vlu-brand-link" style={{ alignItems: 'center' }}>
            <VluBrandShield />
            <div className="vlu-brand-text">
              <span className="vlu-footer-brand-name">NTABLP</span>
              <span className="vlu-footer-brand-sub">Kỹ thuật &amp; Tâm lý</span>
            </div>
          </Link>

          <div className="vlu-footer-meta-item">
            <h3>Liên hệ trực tiếp</h3>
            <p>
              <a href="mailto:tuananhqhvl777@gmail.com">tuananhqhvl777@gmail.com</a>
            </p>
            <p>Nguyễn Tuấn Anh (NTABLP)</p>
          </div>

          <div className="vlu-footer-meta-item">
            <h3>Học thuật song ngành</h3>
            <p>Điện tử - Viễn thông — ĐH Khoa học, ĐH Huế (HUSC)</p>
            <p>Tâm lý học — Khoa Xã hội và Nhân văn (VLU)</p>
          </div>

          <div className="vlu-footer-meta-item">
            <h3>Hồ sơ năng lực</h3>
            <p>
              <a
                href="/document/CV_Nguyen_Tuan_Anh_NTABLP.pdf"
                download="CV_Nguyen_Tuan_Anh_NTABLP.pdf"
              >
                Tải CV Chính thức (PDF)
              </a>
            </p>
            <p>Tôn chỉ: A.M.D.G</p>
          </div>
        </div>

        <div className="vlu-footer-cols">
          <div className="vlu-footer-col">
            <h3>Khám phá</h3>
            <ul>
              <li><Link href="/">Trang chủ NTABLP</Link></li>
              <li><Link href="/#about">Giới thiệu &amp; Triết lý</Link></li>
              <li><Link href="/#skills">Năng lực kỹ thuật</Link></li>
              <li><Link href="/#projects">Hồ sơ dự án</Link></li>
              <li><Link href="/#blog-insights">Nhật ký &amp; Góc nhìn</Link></li>
            </ul>
          </div>

          <div className="vlu-footer-col">
            <h3>Học thuật &amp; Đào tạo</h3>
            <ul>
              <li><Link href="/psychology/">Chuyên trang Tâm lý học VLU</Link></li>
              <li><Link href="/psychology/#vlu-study">Chương trình đào tạo VLU</Link></li>
              <li><Link href="/psychology/#interdisciplinary">Giao thoa Kỹ thuật – Tâm lý</Link></li>
              <li><Link href="/course/">Khóa học Altium &amp; STM32</Link></li>
              <li><Link href="/course/#faq">Câu hỏi thường gặp</Link></li>
            </ul>
          </div>

          <div className="vlu-footer-col">
            <h3>Kênh chia sẻ &amp; Gian hàng</h3>
            <ul>
              <li>
                <a
                  href="https://amdg-ad-majorem-dei-gloriam.notion.site/30501?v=a6d58564694e83b2aaf108ac39b94ef4"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Blog Triết lý AMDG (Notion)
                </a>
              </li>
              <li>
                <a href="https://youtube.com/@ntablp" target="_blank" rel="noopener noreferrer">
                  YouTube Channel @ntablp
                </a>
              </li>
              <li>
                <a
                  href="https://open.spotify.com/show/1CJ734ibjh3QUkYg8kS63b"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Spotify Podcast Lắng Nghe
                </a>
              </li>
              <li>
                <a
                  href="https://ta.tuananhhusc.id.vn/ntashop/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Cửa hàng NTAShop
                </a>
              </li>
              <li>
                <a href="https://shopee.vn/ntablp" target="_blank" rel="noopener noreferrer">
                  Gian hàng Shopee
                </a>
              </li>
            </ul>
          </div>

          <div className="vlu-footer-col">
            <h3>Kết nối &amp; Tài nguyên</h3>
            <ul>
              <li>
                <a
                  href="/document/CV_Nguyen_Tuan_Anh_NTABLP.pdf"
                  download="CV_Nguyen_Tuan_Anh_NTABLP.pdf"
                >
                  Tải Hồ sơ CV (PDF)
                </a>
              </li>
              <li>
                <a href="https://www.facebook.com/ntablp/" target="_blank" rel="noopener noreferrer">
                  Facebook NTABLP
                </a>
              </li>
              <li>
                <a href="https://www.tiktok.com/@ntablp" target="_blank" rel="noopener noreferrer">
                  TikTok @ntablp
                </a>
              </li>
              <li>
                <a
                  href="https://phanmem123.com/category/phan-mem/phan-mem-ky-thuat/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Kho Phần mềm Kỹ thuật
                </a>
              </li>
              <li>
                <a href="mailto:tuananhqhvl777@gmail.com">Gửi Email Hợp tác</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="vlu-footer-bottom">
          <span>
            &copy; 2026 NTABLP • Nguyễn Tuấn Anh — Điện tử - Viễn thông (HUSC) &amp; Tâm lý học (VLU).
          </span>
          <div className="vlu-footer-bottom-links">
            <a href="https://husc.edu.vn/" target="_blank" rel="noopener noreferrer">
              ĐH Khoa học Huế (HUSC)
            </a>
            <a href="https://www.vlu.edu.vn/" target="_blank" rel="noopener noreferrer">
              ĐH Văn Lang (VLU)
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
