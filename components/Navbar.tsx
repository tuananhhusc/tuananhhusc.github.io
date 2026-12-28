'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import { VluBrandShield } from './VluBrandEmblem';

const SECTION_IDS = ['about', 'skills', 'projects', 'psychology', 'blog-insights'];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const dropdownRef = useRef<HTMLLIElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const wasMenuOpen = isOpen;
        setIsOpen(false);
        setDropdownOpen(false);
        if (wasMenuOpen) {
          hamburgerRef.current?.focus();
        }
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Zero-reflow IntersectionObserver Scroll-Spy for active section indicator
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-22% 0px -58% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => {
    setIsOpen(false);
    setDropdownOpen(false);
  };

  return (
    <>
      <div
        className={`nav-backdrop ${isOpen ? 'active' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />
      <div className="vlu-header-wrap">
        <div className="vlu-utility-bar">
          <div className="vlu-utility-inner">
            <div className="vlu-utility-identity">
              <span>Nguyễn Tuấn Anh — ĐH Khoa học Huế &amp; ĐH Văn Lang</span>
            </div>
            <ul className="vlu-utility-links">
              <li>
                <Link href="/" className="is-active" aria-current="page">
                  Trang chủ
                </Link>
              </li>
              <li>
                <Link href="/psychology/">Tâm lý học VLU</Link>
              </li>
              <li>
                <Link href="/course/">Khóa học</Link>
              </li>
              <li>
                <a
                  href="https://amdg-ad-majorem-dei-gloriam.notion.site/30501?v=a6d58564694e83b2aaf108ac39b94ef4"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Blog AMDG
                </a>
              </li>
              <li>
                <a
                  href="/document/CV_Nguyen_Tuan_Anh_NTABLP.pdf"
                  download="CV_Nguyen_Tuan_Anh_NTABLP.pdf"
                  className="vlu-utility-cv"
                >
                  Tải CV (PDF)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <header className="vlu-main-nav-bar">
          <nav className="vlu-nav-inner" aria-label="Điều hướng chính">
            <Link href="/" className="vlu-brand-link" onClick={closeMenu}>
              <VluBrandShield />
              <div className="vlu-brand-text">
                <span className="vlu-brand-name">NTABLP</span>
                <span className="vlu-brand-sub">Kỹ thuật &amp; Tâm lý</span>
              </div>
            </Link>

            <div className="vlu-nav-right">
              <ul className={`vlu-nav-menu ${isOpen ? 'active' : ''}`}>
                <li>
                  <a
                    href="/#about"
                    className={activeSection === 'about' ? 'is-active' : undefined}
                    aria-current={activeSection === 'about' ? 'location' : undefined}
                    onClick={closeMenu}
                  >
                    Giới thiệu
                  </a>
                </li>
                <li>
                  <a
                    href="/#skills"
                    className={activeSection === 'skills' ? 'is-active' : undefined}
                    aria-current={activeSection === 'skills' ? 'location' : undefined}
                    onClick={closeMenu}
                  >
                    Năng lực
                  </a>
                </li>
                <li>
                  <a
                    href="/#projects"
                    className={activeSection === 'projects' ? 'is-active' : undefined}
                    aria-current={activeSection === 'projects' ? 'location' : undefined}
                    onClick={closeMenu}
                  >
                    Dự án
                  </a>
                </li>
                <li>
                  <a
                    href="/#psychology"
                    className={activeSection === 'psychology' ? 'is-active' : undefined}
                    aria-current={activeSection === 'psychology' ? 'location' : undefined}
                    onClick={closeMenu}
                  >
                    Tâm lý học
                  </a>
                </li>
                <li>
                  <a
                    href="/#blog-insights"
                    className={activeSection === 'blog-insights' ? 'is-active' : undefined}
                    aria-current={activeSection === 'blog-insights' ? 'location' : undefined}
                    onClick={closeMenu}
                  >
                    Nhật ký
                  </a>
                </li>
                <li>
                  <a
                    href="https://phanmem123.com/category/phan-mem/phan-mem-ky-thuat/"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                  >
                    Phần mềm
                  </a>
                </li>
                <li ref={dropdownRef} className={`vlu-dropdown ${dropdownOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="vlu-nav-dropdown-btn"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    aria-expanded={dropdownOpen}
                    aria-haspopup="menu"
                    aria-controls="shop-dropdown-menu"
                  >
                    <span>Shop</span>
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      aria-hidden="true"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                  <div id="shop-dropdown-menu" className="vlu-dropdown-menu" role="menu">
                    <a
                      href="https://ta.tuananhhusc.id.vn/ntashop/"
                      target="_blank"
                      rel="noopener noreferrer"
                      role="menuitem"
                      onClick={closeMenu}
                    >
                      Cửa hàng NTAShop
                    </a>
                    <a
                      href="https://www.tiktok.com/@ntablp"
                      target="_blank"
                      rel="noopener noreferrer"
                      role="menuitem"
                      onClick={closeMenu}
                    >
                      Kênh TikTok @ntablp
                    </a>
                    <a
                      href="https://shopee.vn/ntablp"
                      target="_blank"
                      rel="noopener noreferrer"
                      role="menuitem"
                      onClick={closeMenu}
                    >
                      Gian hàng Shopee
                    </a>
                  </div>
                </li>

                <li className="vlu-mobile-only-links">
                  <Link href="/psychology/" className="vlu-flag-btn vlu-flag-btn--navy vlu-flag-btn--sm" onClick={closeMenu}>
                    Chuyên trang Tâm lý học VLU
                  </Link>
                  <Link href="/course/" className="vlu-flag-btn vlu-flag-btn--sm" onClick={closeMenu}>
                    Khóa học Altium &amp; STM32
                  </Link>
                  <a
                    href="/document/CV_Nguyen_Tuan_Anh_NTABLP.pdf"
                    download="CV_Nguyen_Tuan_Anh_NTABLP.pdf"
                    className="vlu-flag-btn vlu-flag-btn--amber vlu-flag-btn--sm"
                    onClick={closeMenu}
                  >
                    Tải CV (PDF)
                  </a>
                </li>
              </ul>

              <div className="vlu-nav-controls">
                <a href="/#contact" className="vlu-flag-btn vlu-flag-btn--sm vlu-nav-cta-desktop">
                  Liên hệ
                </a>
                <ThemeToggle />
                <button
                  ref={hamburgerRef}
                  type="button"
                  className={`vlu-hamburger ${isOpen ? 'active' : ''}`}
                  aria-label={isOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
                  aria-expanded={isOpen}
                  onClick={() => setIsOpen(!isOpen)}
                >
                  <span />
                  <span />
                  <span />
                </button>
              </div>
            </div>
          </nav>
        </header>
      </div>
    </>
  );
}
