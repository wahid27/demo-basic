import { Service, Testimonial } from './types';

export const WHATSAPP_NUMBER = '6282228398585'; // Updated WhatsApp number

export const COMPANY_NAME = 'TechSolutions Indonesia';
export const COMPANY_TAGLINE = 'Inovasi Digital untuk Masa Depan Bisnis Anda';
export const ABOUT_COMPANY = 'TechSolutions Indonesia adalah perusahaan teknologi terkemuka yang berdedikasi untuk memberikan solusi digital inovatif dan transformatif bagi bisnis dari berbagai skala. Dengan tim ahli yang berpengalaman, kami berkomitmen untuk membantu klien mencapai tujuan strategis mereka melalui teknologi terkini dan pendekatan yang berpusat pada pelanggan. Kami percaya bahwa setiap bisnis berhak mendapatkan keunggulan kompetitif di era digital ini, dan kami siap menjadi mitra terpercaya Anda dalam perjalanan tersebut.';
export const HERO_CTA_TEXT = 'Pelajari Lebih Lanjut';

export const HERO_BACKGROUND_IMAGES: string[] = [
  'https://picsum.photos/1920/1080?random=11&blur=2&grayscale', // Modern office environment
  'https://picsum.photos/1920/1080?random=12&blur=2&grayscale', // Tech team collaborating
  'https://picsum.photos/1920/1080?random=13&blur=2&grayscale', // Digital abstract background
  'https://picsum.photos/1920/1080?random=14&blur=2&grayscale', // Server room or data center
];

export const SERVICES: Service[] = [
  {
    id: 'service-1',
    icon: `
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-blue-600">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75A2.25 2.25 0 0015.75 1.5H13.5m-3 0V3.75m3-2.25V3.75M3.75 4.5H18a2.25 2.25 0 012.25 2.25v10.5A2.25 2.25 0 0118 19.5H3.75A2.25 2.25 0 011.5 17.25V6.75A2.25 2.25 0 013.75 4.5z" />
      </svg>
    `,
    title: 'Pengembangan Web Kustom',
    description: 'Membangun website responsif dan powerful sesuai kebutuhan bisnis Anda, dari landing page hingga aplikasi kompleks.',
  },
  {
    id: 'service-2',
    icon: `
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-blue-600">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5v-7.5m-7.5 7.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0018 4.5H3.75A2.25 2.25 0 001.5 6.75v9A2.25 2.25 0 003.75 19.5zm12.9-10.5h.008v.008h-.008V9zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
      </svg>
    `,
    title: 'Aplikasi Mobile Inovatif',
    description: 'Menciptakan aplikasi mobile Android & iOS yang intuitif, berkinerja tinggi, dan user-friendly untuk pengalaman terbaik.',
  },
  {
    id: 'service-3',
    icon: `
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-blue-600">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.042 2.25L13.5 7.5H12l-1.542-5.25m5.582 0l-.809 2.914m-.657.514L12 7.5h-1.5s-1.5-2.25-1.5-2.25m7.818 0l-.809 2.914m-4.664-5.25h6.25m-1.25 10.5H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h14.25c.621 0 1.125-.504 1.125-1.125V13.875c0-.621-.504-1.125-1.125-1.125H15.042" />
      </svg>
    `,
    title: 'Strategi Pemasaran Digital',
    description: 'Meningkatkan visibilitas dan jangkauan brand Anda melalui strategi SEO, SEM, media sosial, dan konten marketing yang terukur.',
  },
  {
    id: 'service-4',
    icon: `
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-blue-600">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 18.75h16.5m-16.5-10.5h16.5M3.75 4.5h16.5" />
      </svg>
    `,
    title: 'Solusi Cloud & Infrastruktur',
    description: 'Meningkatkan efisiensi operasional dan keamanan data dengan implementasi cloud yang aman, skalabel, dan terkelola.',
  },
  {
    id: 'service-5',
    icon: `
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-blue-600">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75l3 3m0 0l3-3m-3 3v6m-2.625-2.25h1.5A2.625 2.625 0 0012 18.75h0a2.625 2.625 0 002.625-2.625v-1.125m-8.625.375h9.75a2.625 2.625 0 002.625-2.625V6.75a2.625 2.625 0 00-2.625-2.625H8.25m6.75 12l-3-3m0 0l-3 3m3-3v6m-2.625-2.25h1.5A2.625 2.625 0 0012 18.75h0a2.625 2.625 0 002.625-2.625v-1.125m-8.625.375h9.75a2.625 2.625 0 002.625-2.625V6.75a2.625 2.625 0 00-2.625-2.625H8.25" />
      </svg>
    `,
    title: 'Desain UI/UX & Branding',
    description: 'Menciptakan identitas visual yang kuat dan pengalaman pengguna yang menarik untuk produk digital Anda.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'testi-1',
    name: 'Rina Wijaya',
    role: 'Direktur PT. Maju Jaya',
    quote: '"Kerja sama dengan TechSolutions sangat memuaskan. Solusi web yang mereka kembangkan benar-benar mendorong pertumbuhan bisnis kami dengan signifikan."',
    avatar: 'https://picsum.photos/128/128?random=4',
  },
  {
    id: 'testi-2',
    name: 'Denny Susanto',
    role: 'Owner Kopi Kita',
    quote: '"Aplikasi mobile dari TechSolutions membantu kami menjangkau pelanggan baru dengan cara yang sangat efektif. Tim mereka profesional dan responsif dalam setiap tahap."',
    avatar: 'https://picsum.photos/128/128?random=5',
  },
  {
    id: 'testi-3',
    name: 'Siti Aminah',
    role: 'Manajer Pemasaran Global',
    quote: '"Strategi digital marketing yang diterapkan TechSolutions memberikan hasil yang luar biasa. Peningkatan engagement dan konversi terlihat jelas dalam waktu singkat."',
    avatar: 'https://picsum.photos/128/128?random=6',
  },
];

export const CONTACT_OPTIONS = [
  {
    id: 'startup',
    title: 'Proyek Startup',
    price: 'Konsultasi Gratis',
    features: [
      'Analisis Kebutuhan',
      'Rekomendasi Solusi',
      'Estimasi Proyek Awal',
    ],
    buttonText: 'Mulai Proyek Startup',
  },
  {
    id: 'enterprise',
    title: 'Solusi Korporat',
    price: 'Diskusi Khusus',
    features: [
      'Pendekatan Strategis',
      'Pengembangan Skala Besar',
      'Dukungan Prioritas',
    ],
    buttonText: 'Ajukan Proposal',
  },
];