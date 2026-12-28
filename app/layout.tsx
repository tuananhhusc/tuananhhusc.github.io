import type { Metadata, Viewport } from 'next';
import { Be_Vietnam_Pro, IBM_Plex_Sans, Geist_Mono } from 'next/font/google';
import './globals.css';
import BackToTop from '@/components/BackToTop';
import ScrollReveal from '@/components/ScrollReveal';

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  display: 'swap',
  variable: '--font-display',
  weight: ['500', '600', '700', '800'],
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin', 'vietnamese'],
  display: 'swap',
  variable: '--font-body',
  weight: ['300', '400', '500', '600', '700'],
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
  weight: ['400', '500', '600'],
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#010433' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL('https://ta.tuananhhusc.id.vn'),
  applicationName: 'NTABLP',
  category: 'technology',
  referrer: 'origin-when-cross-origin',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  title: {
    default: 'NTABLP | Nguyễn Tuấn Anh — Điện tử - Viễn thông (HUSC) & Tâm lý học (VLU)',
    template: '%s | NTABLP',
  },
  description:
    'Trang cá nhân của Nguyễn Tuấn Anh (NTABLP) — Kỹ sư Điện tử - Viễn thông (ĐH Khoa học, ĐH Huế) và sinh viên ngành Tâm lý học (Khoa Xã hội và Nhân văn, ĐH Văn Lang). Thiết kế PCB Altium, lập trình STM32/ESP32, LoRa, tâm sinh lý học và ghi chép AMDG.',
  keywords: [
    'NTABLP',
    'Nguyễn Tuấn Anh',
    'Đại học Khoa học Huế',
    'HUSC',
    'Khoa Điện Điện tử và Công nghệ vật liệu',
    'Đại học Văn Lang',
    'VLU',
    'Khoa Xã hội và Nhân văn VLU',
    'Điện tử Viễn thông',
    'Tâm lý học',
    'Tâm sinh lý học',
    'Psychophysiology',
    'HRV Biofeedback',
    'Thiết kế mạch PCB',
    'Altium Designer',
    'STM32',
    'ESP32',
    'LoRa SX1278',
    'AMDG',
  ],
  authors: [{ name: 'Nguyễn Tuấn Anh', url: 'https://ta.tuananhhusc.id.vn' }],
  creator: 'Nguyễn Tuấn Anh (NTABLP)',
  publisher: 'Nguyễn Tuấn Anh',
  alternates: {
    canonical: 'https://ta.tuananhhusc.id.vn/',
    languages: {
      'vi-VN': 'https://ta.tuananhhusc.id.vn/',
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/image/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico' },
    ],
    apple: '/image/favicon.png',
  },
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'NTABLP',
  },
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: 'https://ta.tuananhhusc.id.vn/',
    siteName: 'NTABLP • Nguyễn Tuấn Anh',
    title: 'NTABLP | Nguyễn Tuấn Anh — Điện tử - Viễn thông (HUSC) & Tâm lý học (VLU)',
    description:
      'Trang cá nhân của Nguyễn Tuấn Anh (NTABLP) — Kỹ sư Điện tử - Viễn thông (HUSC) và sinh viên Tâm lý học (ĐH Văn Lang). Thiết kế PCB, lập trình nhúng STM32/ESP32, cảm biến sinh học và ghi chép AMDG.',
    images: [
      {
        url: '/image/og-home.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'Nguyễn Tuấn Anh (NTABLP) — Điện tử - Viễn thông (HUSC) & Tâm lý học (VLU)',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@ntablp',
    title: 'NTABLP | Nguyễn Tuấn Anh — Điện tử - Viễn thông (HUSC) & Tâm lý học (VLU)',
    description:
      'Kỹ sư Điện tử - Viễn thông (ĐH Khoa học Huế) và sinh viên Tâm lý học (ĐH Văn Lang). Thiết kế PCB Altium, STM32/ESP32, cảm biến sinh học và ghi chép AMDG.',
    images: [
      {
        url: '/image/og-home.jpg',
        width: 1200,
        height: 630,
        alt: 'Nguyễn Tuấn Anh (NTABLP) — Điện tử - Viễn thông (HUSC) & Tâm lý học (VLU)',
      },
    ],
  },
};

const jsonLdData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://ta.tuananhhusc.id.vn/#person',
      name: 'Nguyễn Tuấn Anh',
      alternateName: 'NTABLP',
      url: 'https://ta.tuananhhusc.id.vn/',
      email: 'mailto:tuananhqhvl777@gmail.com',
      image: {
        '@type': 'ImageObject',
        url: 'https://ta.tuananhhusc.id.vn/image/profile.jpg',
        width: 2048,
        height: 2048,
      },
      jobTitle: 'Hardware & Embedded Systems Engineer',
      description:
        'Kỹ sư Điện tử - Viễn thông (Trường Đại học Khoa học, Đại học Huế - HUSC) và sinh viên ngành Tâm lý học (Khoa Xã hội và Nhân văn, Trường Đại học Văn Lang - VLU).',
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Trường Đại học Khoa học, Đại học Huế',
        sameAs: 'https://husc.edu.vn/',
      },
      affiliation: {
        '@type': 'CollegeOrUniversity',
        name: 'Trường Đại học Văn Lang',
        sameAs: 'https://www.vlu.edu.vn/',
      },
      knowsAbout: [
        'Electronics and Telecommunications',
        'Embedded Systems',
        'IoT Sensors',
        'PCB Design',
        'STM32 ARM Cortex-M',
        'ESP32',
        'Altium Designer',
        'LoRa Sub-GHz',
        'Cognitive Psychology',
        'Psychophysiology',
        'HRV Biofeedback',
        'Human-Computer Interaction',
      ],
      sameAs: [
        'https://www.facebook.com/ntablp/',
        'https://www.tiktok.com/@ntablp',
        'https://shopee.vn/ntablp',
        'https://youtube.com/@ntablp',
        'https://open.spotify.com/show/1CJ734ibjh3QUkYg8kS63b',
        'https://amdg-ad-majorem-dei-gloriam.notion.site/30501?v=a6d58564694e83b2aaf108ac39b94ef4',
        'https://ta.tuananhhusc.id.vn/ntashop/',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://ta.tuananhhusc.id.vn/#website',
      url: 'https://ta.tuananhhusc.id.vn/',
      name: 'NTABLP • Nguyễn Tuấn Anh',
      description:
        'Trang cá nhân, hồ sơ kỹ thuật phần cứng và ghi chép Tâm lý học của Nguyễn Tuấn Anh (NTABLP).',
      publisher: {
        '@id': 'https://ta.tuananhhusc.id.vn/#person',
      },
      inLanguage: 'vi-VN',
    },
    {
      '@type': 'ProfilePage',
      '@id': 'https://ta.tuananhhusc.id.vn/#profilepage',
      url: 'https://ta.tuananhhusc.id.vn/',
      name: 'NTABLP | Nguyễn Tuấn Anh — Điện tử - Viễn thông (HUSC) & Tâm lý học (VLU)',
      isPartOf: {
        '@id': 'https://ta.tuananhhusc.id.vn/#website',
      },
      mainEntity: {
        '@id': 'https://ta.tuananhhusc.id.vn/#person',
      },
      dateModified: '2026-12-28',
      inLanguage: 'vi-VN',
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="vi"
      className={`${beVietnamPro.variable} ${ibmPlexSans.variable} ${geistMono.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('ntablp-landing-theme');
                  if (saved === 'dark') {
                    document.documentElement.setAttribute('data-theme', 'dark');
                  } else {
                    document.documentElement.removeAttribute('data-theme');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body>
        <a href="#main-content" className="vlu-skip-link">
          Chuyển đến nội dung chính
        </a>
        {children}
        <BackToTop />
        <ScrollReveal />
      </body>
    </html>
  );
}
