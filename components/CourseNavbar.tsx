'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import { VluBrandShield } from './VluBrandEmblem';

const SECTION_IDS = ['preview', 'benefits', 'how-it-works', 'faq'];

export default function CourseNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
        hamburgerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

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
        if (visible.length > 0) setActiveSection(visible[0].target.id);
      },
      { rootMargin: '-22% 0px -58% 0px', threshold: [0.1, 0.35, 0.6] }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setIsOpen(false);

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
              <span>Đào tạo Thực chiến — Altium Designer &amp; STM32 ARM</span>
            </div>
            <ul className="vlu-utility-links">
              <li>
                <Link href="/">Trang chủ</Link>
              </li>
              <li>
                <Link href="/psychology/">Tâm lý học VLU</Link>
              </li>
              <li>
                <Link href="/course/" className="is-active" aria-current="page">
                  Khóa học
                </Link>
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
          <nav className="vlu-nav-inner" aria-label="Điều hướng Khóa học">
            <Link href="/" className="vlu-brand-link" onClick={closeMenu}>
              <VluBrandShield />
              <div className="vlu-brand-text">
                <span className="vlu-brand-name">NTABLP</span>
                <span className="vlu-brand-sub">Đào tạo Phần cứng</span>
              </div>
            </Link>

            <div className="vlu-nav-right">
              <ul className={`vlu-nav-menu ${isOpen ? 'active' : ''}`}>
                <li>
                  <Link href="/" onClick={closeMenu}>
                    Trang chủ
                  </Link>
                </li>
                <li>
                  <a
                    href="#preview"
                    className={activeSection === 'preview' ? 'is-active' : undefined}
                    aria-current={activeSection === 'preview' ? 'location' : undefined}
                    onClick={closeMenu}
                  >
                    Video mẫu
                  </a>
                </li>
                <li>
                  <a
                    href="#benefits"
                    className={activeSection === 'benefits' ? 'is-active' : undefined}
                    aria-current={activeSection === 'benefits' ? 'location' : undefined}
                    onClick={closeMenu}
                  >
                    Năng lực
                  </a>
                </li>
                <li>
                  <a
                    href="#how-it-works"
                    className={activeSection === 'how-it-works' ? 'is-active' : undefined}
                    aria-current={activeSection === 'how-it-works' ? 'location' : undefined}
                    onClick={closeMenu}
                  >
                    Lộ trình 3 bước
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    className={activeSection === 'faq' ? 'is-active' : undefined}
                    aria-current={activeSection === 'faq' ? 'location' : undefined}
                    onClick={closeMenu}
                  >
                    Hỏi đáp
                  </a>
                </li>
                <li>
                  <Link href="/psychology/" onClick={closeMenu}>
                    Tâm lý học VLU
                  </Link>
                </li>

                <li className="vlu-mobile-only-links">
                  <a href="#register" className="vlu-flag-btn vlu-flag-btn--sm" onClick={closeMenu}>
                    Đăng ký sớm ưu đãi 30%
                  </a>
                </li>
              </ul>

              <div className="vlu-nav-controls">
                <a href="#register" className="vlu-flag-btn vlu-flag-btn--sm vlu-nav-cta-desktop">
                  Đăng ký sớm
                </a>
                <ThemeToggle className="theme-toggle-btn" />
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
