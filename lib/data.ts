import { Certificate, Project, Skill, TimelineItem } from "./types";

export const profile = {
  name: "Feri Adiansah",
  title: "Informatics Engineering Student",
  university: "Universitas Gunadarma",
  universityShort: "Gunadarma",
  start: "2023 - Present",
  background: "SMK Pelita Nusantara",
  major: "Rekayasa Perangkat Lunak",
  email: "feriadiansah25@gmail.com",
  github: "https://github.com/feriadiansah",
  linkedin: "https://www.linkedin.com/in/feri-adiansah-68581b280/",
  cvUrl: "/cv/cv-feri adiansah.pdf",
  heroDescription:
    "Mahasiswa Teknik Informatika Universitas Gunadarma dengan latar belakang Informatika yang memiliki minat dalam artificial intelligence, web development, dan teknologi digital.",
  aboutDescription:
    "Saya adalah mahasiswa Teknik Informatika Universitas Gunadarma dengan latar belakang Informatika. Saya memiliki ketertarikan dalam membangun aplikasi digital, mengeksplorasi AI, dan menciptakan solusi teknologi dengan pengalaman pengguna yang baik.",
  interests: [
    "Software Development",
    "Web Development",
    "Artificial Intelligence",
    "Database Management",
    "Information Technology",
  ],
};

export const skills: Skill[] = [
  // Programming
  { name: "JavaScript", category: "Programming" },
  { name: "TypeScript", category: "Programming" },
  { name: "PHP", category: "Programming" },
  { name: "Python", category: "Programming" },
  { name: "Dart", category: "Programming" },
  // Frontend
  { name: "HTML", category: "Frontend" },
  { name: "CSS", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Three.js", category: "Frontend" },
  // Mobile
  { name: "Flutter", category: "Mobile" },
  // Backend
  { name: "Node.js", category: "Backend" },
  { name: "Express", category: "Backend" },
  { name: "Laravel", category: "Backend" },
  // Database
  { name: "MySQL", category: "Database" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Supabase", category: "Database" },
  { name: "Firebase", category: "Database" },
  // Tools
  { name: "Git", category: "Tools" },
  { name: "GitHub", category: "Tools" },
  { name: "VS Code", category: "Tools" },
  { name: "Blender", category: "Tools" },
  { name: "Figma", category: "Tools" },
  { name: "XAMPP", category: "Tools" },
  { name: "Wokwi", category: "Tools" },
  // AI
  { name: "Artificial Intelligence Basic", category: "AI" },
  { name: "Prompt Engineering", category: "AI" },
  { name: "AI Coding & MCP Workflow", category: "AI" },
];

export const skillCategories = [
  "Programming",
  "Frontend",
  "Mobile",
  "Backend",
  "Database",
  "Tools",
  "AI",
] as const;

export const projects: Project[] = [
  {
    slug: "salon-muslimah-shafwah-3d",
    name: "Salon Muslimah Shafwah 3D",
    description:
      "Website reservasi interaktif 3D berbasis React, Three.js, dan Blender yang memungkinkan pelanggan menjelajahi ruang salon secara virtual, membuka pintu ruang spa, mengisi buku reservasi animasi terintegrasi REST API, mencetak tiket reservasi, hingga bertanya langsung ke karakter 3D Kak Admin.",
    category: "3D Interactive Web / Full-Stack",
    tech: ["React", "Three.js", "Blender", "REST API", "Vite"],
    github: "https://github.com/Salon-Muslimah-Shafwah",
    demo: "https://salon-shafwah.vercel.app",
    thumbnail: "/images/shafwa_1.png",
    detail: {
      overview:
        "Salon Muslimah Shafwah 3D adalah aplikasi web reservasi interaktif 3D yang dirancang untuk menghadirkan pengalaman kunjungan salon muslimah secara virtual langsung di browser desktop maupun mobile.",
      problem:
        "Website reservasi salon konvensional umumnya bersifat statis sehingga calon pelanggan sulit membayangkan suasana ruangan, privasi area spa, serta daftar layanan dan ketersediaan jadwal secara menarik dan interaktif.",
      solution:
        "Membangun ruang salon 3D lengkap (area resepsionis, kursi rias, kursi keramas, dan ruang spa privat berpintu interaktif) di Blender lalu mengoptimalkannya untuk WebGL dengan Three.js dan React, lengkap dengan buku reservasi 3D, integrasi REST API jadwal/layanan, cetak tiket, serta asisten virtual 3D.",
      features: [
        "Eksplorasi ruangan 3D interaktif dengan kontrol WASD (desktop) dan Touch D-Pad (mobile) serta sistem kolisi dua ruangan",
        "Pintu ruang spa privat interaktif yang dapat dibuka-tutup saat diklik",
        "Buku reservasi interaktif terintegrasi REST API (daftar layanan, harga, stylist, dan slot jadwal real-time) + fitur cetak tiket & konfirmasi WhatsApp",
        "Karakter 3D animasi Kak Admin (TRELLIS + Mixamo retargeting) dengan fitur tanya-jawab layanan",
        "Optimasi performa khusus perangkat mobile (Draco compression, WebP texture 512px, mesh merging, dan Mode Ringan)",
        "Dukungan PWA (Progressive Web App) dan pencahayaan otomatis yang hangat dan bersih",
      ],
      stack: [
        "React",
        "Three.js",
        "React Three Fiber",
        "Blender",
        "Vite",
        "REST API",
        "Vercel",
      ],
      process: [
        "Merancang tata letak interior salon 3D, logo, dan pencahayaan hangat di Blender",
        "Mengoptimalkan aset .glb dengan penggabungan mesh, kompresi Draco, dan tekstur WebP agar ringan di HP",
        "Membangun antarmuka interaktif React + Three.js beserta kontrol navigasi kamera, kolisi, dan interaksi klik objek",
        "Mengintegrasikan buku reservasi dan chatbot asisten dengan endpoint REST API backend tim",
        "Melakukan optimasi mobile responsiveness, mode ringan, dan deployment production ke Vercel",
      ],
      challenges: [
        "Menekan ukuran aset 3D dan jumlah draw calls agar tetap berjalan mulus di laptop tanpa GPU dedicated maupun HP berspesifikasi rendah",
        "Menjaga konsistensi tekstur dan animasi karakter 3D saat proses retargeting dari Mixamo ke format GLB",
        "Menangani fallback reservasi dan cetak tiket secara mulus saat terjadi pembatasan CORS/Origin di sisi server",
      ],
      gallery: [
        "/images/shafwa_2.png",
        "/images/shafwa_3.png",
      ],
      result:
        "Berhasil diluncurkan secara live di Vercel dengan ukuran aset 3D ~1 MB yang ringan diakses dari berbagai perangkat, menghadirkan pengalaman reservasi salon 3D yang unik, responsif, dan siap digunakan untuk presentasi capstone.",
    },
  },
  {
    slug: "smart-gadai-pegadaian",
    name: "Smart Gadai (Sistem Penagihan Digital)",
    description:
      "Aplikasi web berbasis Laravel untuk mendigitalisasi sistem penagihan nasabah. Dilengkapi fitur Import Excel dengan algoritma data cleansing otomatis, manajemen relasi CIF, dan integrasi WhatsApp API untuk pengiriman pesan tagihan dinamis.",
    category: "Web Application",
    tech: ["Laravel", "PHP", "MySQL", "WhatsApp API"],
    github: "https://github.com/davinyoga/dvapps",
    demo: undefined,
    thumbnail: "/images/gadai1.png",
    detail: {
      overview:
        "Smart Gadai adalah sistem informasi manajemen penagihan berbasis web yang dirancang untuk mendigitalisasi dan mengotomatisasi pengingat jatuh tempo nasabah Pegadaian melalui integrasi WhatsApp.",
      problem:
        "Admin sering merekap data jatuh tempo secara manual dan mengirim pesan satu per satu. Selain itu, raw data Excel sering tidak konsisten (seperti nomor HP yang kehilangan angka 0 di depan atau berubah menjadi Scientific Notation/E+10), sehingga pengiriman pesan sering gagal.",
      solution:
        "Membangun aplikasi web Laravel dengan modul Import Excel (ETL) yang dibekali algoritma pembersihan data (data cleansing) otomatis, manajemen relasi CIF, serta generator tautan WhatsApp dinamis untuk efisiensi penagihan.",
      features: [
        "Sistem Import Excel (ETL) untuk data nasabah dan riwayat pinjaman",
        "Algoritma Data Cleansing otomatis untuk anomali format angka (E+10)",
        "Standarisasi nomor telepon pintar berbasis Regex (format 08 / 62)",
        "Manajemen database relasional untuk Customer Information File (CIF)",
        "Generator Tautan WhatsApp Dinamis dengan template pesan resmi Pegadaian",
        "Update or Create logic untuk mencegah duplikasi data nasabah",
        "Fitur reset dan truncate database yang aman dari Foreign Key Constraints",
      ],
      stack: ["Laravel", "PHP", "MySQL", "WhatsApp API", "cPanel"],
      process: [
        "Menganalisis alur penagihan manual dan struktur raw data Excel admin",
        "Merancang skema database relasional (Nasabah, Pinjaman, Tagihan)",
        "Mengembangkan logika Import Excel dan algoritma pembersihan string/angka",
        "Mengintegrasikan output data dengan URL WhatsApp API beserta formatting pesannya",
        "Debugging anomali tipe data dari Excel dan penyelesaian konflik constraints database",
        "Deployment aplikasi dan migrasi database ke production server (cPanel)",
      ],
      challenges: [
        "Menangani nomor telepon Excel yang otomatis dibaca sebagai Scientific Notation (E+10) oleh sistem backend",
        "Mencegah duplikasi data nasabah berdasarkan CIF tanpa merusak riwayat pinjaman sebelumnya",
        "Menyelesaikan konflik Foreign Key saat admin perlu mereset (truncate) data lama yang saling berelasi",
      ],
      gallery: [
        "/images/gadai2.png",
        "/images/gadai3.png",
        "/images/gadai4.png",
      ],
      result:
        "Sistem berhasil memangkas waktu penagihan secara drastis dengan tingkat keberhasilan format WhatsApp 100%, menghilangkan human error akibat format Excel yang berantakan.",
    },
  },
  {
    slug: "resign-aja-dulu",
    name: "ResignAjaDulu",
    description:
      "Platform HR berbasis AI untuk mengukur tingkat kesiapan resign pekerja menggunakan prediksi model Machine Learning dan saran karier generatif.",
    category: "Full-Stack Web / Artificial Intelligence",
    tech: ["Node.js", "React.js", "Python", "TensorFlow"],
    github: "https://github.com/feriadiansah",
    demo: undefined,
    thumbnail: "/images/resign-1.png",
    detail: {
      overview:
        "ResignAjaDulu adalah platform HR berbasis AI yang dirancang untuk menganalisis tingkat kesiapan resign pekerja dan memberikan saran karier secara generatif.",
      problem:
        "Banyak pekerja mengambil keputusan resign yang emosional tanpa perhitungan objektif mengenai kondisi finansial, relevansi keahlian, dan peluang riil di pasar kerja.",
      solution:
        "Membangun ekosistem aplikasi microservices yang memadukan model Neural Network untuk memprediksi tingkat risiko resign secara akurat, serta AI generatif untuk rekomendasi karier.",
      features: [
        "Prediksi risiko resign menggunakan model Neural Network",
        "Sistem rekomendasi karier adaptif berbasis AI generatif",
        "Analisis variabel metrik finansial, keahlian, dan pasar kerja",
        "Antarmuka interaktif yang terintegrasi dengan REST API",
      ],
      stack: ["Node.js", "React.js", "Python", "TensorFlow"],
      process: [
        "Penyusunan perancangan sistem dan arsitektur microservices",
        "Pembuatan model Machine Learning menggunakan Python",
        "Pembangunan backend Node.js dan frontend React.js",
        "Deployment teknis dan penyusunan materi presentasi proyek",
      ],
      challenges: [
        "Mengintegrasikan ekosistem Node.js, React, dan Python secara mulus",
        "Mengkalibrasi akurasi model AI dengan metrik variabel dunia nyata",
        "Menyajikan analisis finansial yang tajam dengan antarmuka yang berempati",
      ],
      gallery: [
        "/images/resign-2.png",
        "/images/resign-3.png",
        "/images/resign-4.png",
      ],
      result:
        "ResignAjaDulu berhasil menyajikan platform evaluasi karier yang objektif, membantu pekerja menghindari keputusan resign yang emosional melalui prediksi AI yang akurat, serta sukses membuktikan integrasi yang stabil antara ekosistem web dan machine learning.",
    },
  },
  {
    slug: "esp32-smart-mascot",
    name: "IoT Smart Watering",
    description:
      "Project IoT berupa sistem penyiraman tanaman otomatis menggunakan NodeMCU, sensor soil moisture, relay, dan terintegrasi dengan dashboard pemantauan berbasis Laravel.",
    category: "Internet of Things",
    tech: ["NodeMCU", "Arduino", "Soil Moisture", "Relay", "Laravel"],
    github: "https://github.com/feriadiansah",
    demo: undefined,
    thumbnail: "/images/smartfarm-cover.png",
    detail: {
      overview:
        "IoT Smart Watering adalah sistem penyiraman tanaman otomatis berbasis Internet of Things yang memonitor kelembapan tanah dan mengontrol pompa air secara otomatis, serta terintegrasi dengan dashboard web Laravel.",
      problem:
        "Perawatan tanaman seringkali terkendala oleh rutinitas penyiraman yang tidak konsisten, terutama saat pemilik tidak berada di lokasi, sehingga berisiko membuat tanaman mati kekeringan atau kelebihan air.",
      solution:
        "Membangun sistem cerdas menggunakan mikrokontroler NodeMCU dan sensor soil moisture yang mampu menyiram tanaman secara otomatis saat tanah kering, dilengkapi dengan dashboard web berbasis Laravel untuk pemantauan data dari jarak jauh.",
      features: [
        "Penyiraman air otomatis berdasarkan tingkat kelembapan tanah",
        "Monitoring kondisi tanah secara real-time",
        "Dashboard admin interaktif berbasis web (Laravel)",
        "Konektivitas nirkabel (Wi-Fi) untuk pengiriman data sensor",
        "Pencatatan riwayat data penyiraman secara berkala",
      ],
      stack: [
        "NodeMCU",
        "Arduino IDE",
        "C++",
        "Soil Moisture Sensor",
        "Relay Module",
        "Laravel",
        "MySQL",
      ],
      process: [
        "Perancangan skematik hardware dan struktur database",
        "Perakitan komponen NodeMCU, sensor, dan relay (pompa air)",
        "Pemrograman mikrokontroler untuk membaca sensor dan mengirim HTTP request",
        "Pengembangan dashboard web pemantauan menggunakan framework Laravel",
        "Integrasi hardware ke server web dan pengujian sistem secara keseluruhan",
      ],
      challenges: [
        "Mengkalibrasi nilai batas (threshold) sensor soil moisture agar akurat membaca kondisi tanah",
        "Menjaga koneksi Wi-Fi NodeMCU tetap stabil saat mengirimkan data sensor ke server",
        "Mengelola lalu lintas data agar sinkronisasi antara perangkat IoT dan dashboard web berjalan real-time",
      ],
      gallery: [
        "/images/smart-1.png",
        "/images/smart-2.png",
        "/images/smart-3.png",
      ],
      result:
        "Sistem IoT Smart Watering berhasil mengotomatisasi proses penyiraman tanaman secara efisien berdasarkan data kelembapan tanah, serta memudahkan pengguna dalam memantau kondisi tanaman dari jarak jauh melalui dashboard web interaktif.",
    },
  },
];

export const timeline: TimelineItem[] = [
  {
    id: "smk-plus pelita nusantara",
    icon: "graduation",
    period: "2020 - 2023",
    title: "Rekayasa Perangkat Lunak",
    org: "SMK Plus Pelita Nusantara",
    description:
      "Lulusan Rekayasa Perangkat Lunak (RPL) dengan fokus pada fundamental Web Development. Memiliki pengalaman dasar dalam merancang antarmuka web (UI) interaktif dan membangun aplikasi website fungsional dari sisi Front-End hingga Back-End menggunakan framework PHP.",
    skills: [
      "HTML, CSS & JavaScript",
      "PHP",
      "CodeIgniter",
      "UI/UX Design (Figma)",
      "Web Development",
    ],
  },
  {
    id: "pkl-jgu",
    icon: "briefcase",
    period: "September 2021 - Februari 2022",
    duration: "6 Bulan",
    title: "Web Developer Intern (PKL)",
    org: "Jakarta Global University (JGU)",
    description:
      "Melaksanakan Praktik Kerja Lapangan (PKL) dengan fokus pada Front-End Development. Merancang dan membangun antarmuka website menggunakan framework Angular serta mengintegrasikan template Admin Dashboard untuk mempercepat proses pengembangan UI dan mempermudah integrasi dengan sisi Back-End dan layanan Firebase.",
    skills: [
      "Angular",
      "Firebase",
      "Front-End Development",
      "UI Integration",
      "Web Design",
    ],
  },
  {
    id: "gunadarma",
    icon: "university",
    period: "2023 - Present",
    title: "Informatics Student",
    org: "Universitas Gunadarma",
    description:
      "Mahasiswa Informatika yang antusias mengintegrasikan Web Development dengan Artificial Intelligence. Mendalami algoritma, perancangan sistem, UI/UX, dan arsitektur database.",
    skills: [
      "Web Development",
      "AI Fundamentals",
      "Database Design",
      "System Analysis",
      "Algorithm",
    ],
  },
];

export const certificates: Certificate[] = [
  {
    id: "cert-dicoding-ai",
    name: "Coding Camp 2026: AI Engineer",
    institution: "Dicoding & DBS Foundation",
    year: "2026",
    description:
      "Lulus sebagai Students Full Graduate pada program beasiswa Coding Camp 2026 spesialisasi AI Engineer. Pelatihan komprehensif ini mencakup keterampilan teknis kecerdasan buatan dan pengembangan soft skills.",
    skills: [
      "AI Engineering",
      "Machine Learning",
      "Data Analysis",
      "Problem Solving",
    ],
    image: "/images/sertifikat1.png",
  },
  {
    id: "cert-tbi-english",
    name: "English for Business Communication",
    institution: "TBI (The British Institute) & Dicoding",
    year: "2026",
    description:
      "Menyelesaikan kursus singkat mengenai komunikasi bisnis profesional dalam bahasa Inggris yang diselenggarakan oleh TBI sebagai bagian dari program Coding Camp DBS Foundation, dengan skor kelulusan 76%.",
    skills: [
      "Business Communication",
      "English Proficiency",
      "Professional Communication",
    ],
    image: "/images/sertifikat2.png",
  },
  {
    id: "cert-ibm-granite",
    name: "Code Generation and Optimization Using IBM Granite",
    institution: "IBM SkillsBuild",
    year: "2025",
    description:
      "Menyelesaikan pelatihan (3,5 jam) dari IBM SkillsBuild mengenai pemanfaatan model AI generatif IBM Granite untuk menulis, menganalisis, dan mengoptimalkan kode pemrograman.",
    skills: [
      "Generative AI",
      "Code Optimization",
      "IBM Granite",
      "AI Assistance",
    ],
    image: "/images/sertifikat3.png",
  },
  {
    id: "cert-dicoding-python",
    name: "Memulai Pemrograman dengan Python",
    institution: "Dicoding Indonesia",
    year: "2026",
    description:
      "Meraih sertifikat kompetensi kelulusan dari Dicoding Academy. Kelas ini mencakup sintaks dasar Python, tipe data, struktur kontrol, fungsi, dan konsep dasar pemrograman berbasis objek (OOP).",
    skills: [
      "Python",
      "Programming Fundamentals",
      "Data Structures",
      "Algorithm",
    ],
    image: "/images/sertifikat5.png",
  },
  {
    id: "cert-dicoding-ml-pemula",
    name: "Belajar Machine Learning untuk Pemula",
    institution: "Dicoding Indonesia",
    year: "2026",
    description:
      "Meraih sertifikat kompetensi kelulusan dari Dicoding Academy. Kelas ini membahas pemahaman dasar machine learning, teknik pengolahan data, hingga pembuatan model prediktif menggunakan Python.",
    skills: [
      "Machine Learning",
      "Data Processing",
      "Predictive Modeling",
      "Python",
    ],
    image: "/images/sertifikat4.png",
  },
  {
    id: "cert-dicoding-dl-mahir",
    name: "Membangun Proyek Deep Learning Tingkat Mahir",
    institution: "Dicoding Indonesia",
    year: "2026",
    description:
      "Meraih sertifikat kompetensi kelulusan tingkat mahir dari Dicoding Academy. Fokus pada perancangan, pelatihan, dan implementasi arsitektur jaringan saraf tiruan (Neural Networks) untuk menyelesaikan masalah kompleks.",
    skills: [
      "Deep Learning",
      "Neural Networks",
      "Advanced AI",
      "TensorFlow / PyTorch",
    ],
    image: "/images/sertifikat6.png",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },

  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#journey" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];
