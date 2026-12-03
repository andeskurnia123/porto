import React, { useEffect, useState } from "react";
import {
  ArrowUpRight, Instagram, Linkedin, Mail, MapPin, Menu, Moon,
  Phone, Sun, X, Code2, Smartphone, BrainCircuit, ExternalLink,
  GraduationCap, Award, ChevronDown
} from "lucide-react";

const projects = [
  {
    title: { id: "Aplikasi Cek Kesegaran Ikan Tongkol", en: "Tuna Freshness Detection App" },
    category: { id: "Machine Learning · Android", en: "Machine Learning · Android" },
    description: {
      id: "Aplikasi Android untuk mengklasifikasikan kesegaran ikan tongkol menggunakan CNN MobileNetV2, transfer learning, dan TensorFlow Lite untuk inferensi di perangkat.",
      en: "An Android app that classifies tuna freshness using a MobileNetV2 CNN, transfer learning, and on-device inference with TensorFlow Lite."
    },
    tags: ["MobileNetV2", "TensorFlow Lite", "Android", "Python"],
    icon: BrainCircuit,
    link: "#contact"
  },
  {
    title: { id: "Website UMKM Kuliner", en: "Local Food Business Website" },
    category: { id: "Web Development", en: "Web Development" },
    description: {
      id: "Website kuliner responsif dengan katalog menu, galeri, testimonial, kontak WhatsApp, serta alur pemesanan dan informasi pembayaran.",
      en: "A responsive food business website with a menu catalog, gallery, testimonials, WhatsApp contact, ordering flow, and payment information."
    },
    tags: ["React", "HTML", "CSS", "JavaScript"],
    icon: Code2,
    link: "#contact"
  },
  {
    title: { id: "Prototype Klasifikasi Citra", en: "Image Classification Prototype" },
    category: { id: "Computer Vision", en: "Computer Vision" },
    description: {
      id: "Eksplorasi pengolahan citra dan klasifikasi berbasis deep learning untuk membantu membangun sistem pengenalan objek secara otomatis.",
      en: "An exploration of image processing and deep-learning classification for building an automated object recognition system."
    },
    tags: ["CNN", "OpenCV", "Python", "TFLite"],
    icon: Smartphone,
    link: "#contact"
  }
];

const skills = [
  { name: "React.js", logo: "/assets/React.js.png" },
  { name: "HTML5", logo: "/assets/HTML5.png" },
  { name: "CSS3", logo: "/assets/CSS3.png" },
  { name: "Python", logo: "/assets/Python.png" },
  { name: "Java", logo: "/assets/java.png" },
  { name: "Android", logo: "/assets/android.png" },
  { name: "Kotlin", logo: "/assets/kotlin.png" },
  { name: "PHP", logo: "/assets/php.png" }
];

const softSkills = [
  { name: { id: "Public Speaking", en: "Public Speaking" }, icon: "🎤" },
  { name: { id: "Komunikasi", en: "Communication" }, icon: "💬" },
  { name: { id: "Kerja Tim", en: "Teamwork" }, icon: "🤝" },
  { name: { id: "Leadership", en: "Leadership" }, icon: "📌" },
  { name: { id: "Problem Solving", en: "Problem Solving" }, icon: "🧠" },
  { name: { id: "Adaptasi", en: "Adaptability" }, icon: "⚡" },
  { name: { id: "Manajemen Waktu", en: "Time Management" }, icon: "⏱️" },
  { name: { id: "Bertanggung Jawab", en: "Accountability" }, icon: "✅" }
];

const translations = {
  id: {
    nav: ["Beranda", "Tentang", "Keahlian", "Proyek", "Pendidikan", "Kontak"],
    home: "Beranda", about: "Tentang", skills: "Keahlian", projects: "Proyek", education: "Pendidikan", contact: "Kontak",
    available: "Terbuka untuk kesempatan baru", hello: "Halo, saya", role: "Developer & Machine Learning",
    intro: "Saya membangun solusi digital yang fungsional melalui web development, aplikasi Android, dan machine learning.",
    webAndroid: "Web & Android", viewProjects: "Lihat Proyek", contactMe: "Hubungi Saya", profile: "PROFIL", developer: "Developer & Penggemar ML",
    aboutTitle: "Tentang Saya", aboutSubtitle: "Profil singkat dan fokus yang sedang saya kembangkan.",
    aboutHeadline: "Teknologi sebagai alat untuk menyelesaikan masalah.",
    aboutOne: "Saya memiliki ketertarikan pada pengembangan aplikasi dan pemanfaatan kecerdasan buatan. Dalam proyek akademik, saya mengembangkan aplikasi Android untuk klasifikasi kesegaran ikan tongkol dengan MobileNetV2 dan TensorFlow Lite.",
    aboutTwo: "Saya juga mengembangkan website dengan perhatian pada tampilan visual, responsivitas, struktur kode, dan pengalaman pengguna.",
    aboutThree: "Selain kemampuan teknis, saya memiliki soft skill seperti public speaking, komunikasi yang jelas, kerja tim, dan kepemimpinan, yang membantu saya berkolaborasi dengan tim dan menyampaikan ide secara efektif kepada stakeholder.",
    location: "LOKASI", opportunity: "Terbuka untuk kesempatan kerja, freelance, dan kolaborasi proyek.", focus: "FOKUS",
    focusText: "Web development, Android, computer vision, dan machine learning.", skillsTitle: "Keahlian",
    skillsSubtitle: "Kombinasi kemampuan teknis dan soft skill yang saya bawa dalam bekerja dan berkolaborasi.",
    softSkills: "Soft Skills", softSkillsTitle: "Komunikasi, leadership, dan kolaborasi untuk tim yang sehat",
    projectsTitle: "Proyek Pilihan", projectsSubtitle: "Beberapa proyek yang merepresentasikan kemampuan dan minat saya.", projectDetails: "Detail proyek",
    educationTitle: "Pendidikan & Aktivitas", educationSubtitle: "Perjalanan akademik, organisasi, dan pengembangan diri.",
    timeline: [
      { period: "Pendidikan Tinggi", title: 'UPN "Veteran" Jakarta', text: "Menempuh pendidikan dan mengembangkan berbagai proyek teknologi sebagai bagian dari perjalanan akademik." },
      { period: "Oktober 2024 – Februari 2025", title: "Full Stack Development Intern", organization: "PT. Cenplus Komputer Senter", location: "Roseville SOHO & Suite, Lantai 11 No. 1137, Sunburst CBD Lot 1.8, BSD City, Tangerang", text: "Menjalani internship di perusahaan yang bergerak di bidang pendidikan dan software, dengan fokus pada pengembangan full stack serta penerapan keterampilan web untuk membangun solusi digital." },
      { period: "Pengalaman Organisasi · 1 Periode", title: "Staff of Training — VIMAVEJA", text: "Berkontribusi di VIMAVEJA (Voli Mahasiswa Veteran Jakarta) dengan menyusun jadwal latihan selama satu periode (1 tahun), memimpin dan mengawasi kegiatan latihan, serta mengoordinasikan latih tanding antar mahasiswa di luar kampus. Saya juga mengevaluasi kekurangan tim untuk menentukan fokus latihan berikutnya. Pengalaman ini mengasah perencanaan, koordinasi tim, pemantauan progres, dan evaluasi berkelanjutan—kemampuan yang relevan dalam mengelola proyek IT dan meningkatkan solusi secara iteratif." },
      { period: "Organisasi & Aktivitas", title: "Paskibraka & Pramuka", text: "Aktif dalam kegiatan pengembangan diri, kedisiplinan, kerja sama, dan organisasi." },
      { period: "Riset Proyek", title: "MobileNetV2 + Android", text: "Mengembangkan penelitian terapan klasifikasi kesegaran ikan tongkol berbasis CNN dan implementasi TensorFlow Lite pada Android." }
    ],
    connect: "MARI TERHUBUNG", contactTitle: "Punya proyek atau peluang untuk dibicarakan?",
    contactText: "Saya terbuka untuk diskusi, kolaborasi, dan kesempatan baru.", chatWhatsapp: "Chat via WhatsApp",
    copyright: "Hak cipta dilindungi.", backTop: "Kembali ke atas", theme: "Ganti tema", menu: "Menu", language: "Bahasa"
  },
  en: {
    nav: ["Home", "About", "Skills", "Projects", "Education", "Contact"],
    home: "Home", about: "About", skills: "Skills", projects: "Projects", education: "Education", contact: "Contact",
    available: "Open to new opportunities", hello: "Hi, I'm", role: "Developer & Machine Learning",
    intro: "I build practical digital solutions through web development, Android applications, and machine learning.",
    webAndroid: "Web & Android", viewProjects: "View Projects", contactMe: "Get in Touch", profile: "PROFILE", developer: "Developer & ML Enthusiast",
    aboutTitle: "About Me", aboutSubtitle: "A brief introduction and the areas I am currently developing.",
    aboutHeadline: "Technology as a tool for solving problems.",
    aboutOne: "I am interested in application development and the use of artificial intelligence. For an academic project, I built an Android app that classifies tuna freshness with MobileNetV2 and TensorFlow Lite.",
    aboutTwo: "I also build websites with attention to visual design, responsiveness, code structure, and user experience.",
    aboutThree: "Alongside my technical abilities, I bring soft skills in public speaking, clear communication, teamwork, and leadership. These help me collaborate effectively and communicate ideas to stakeholders.",
    location: "LOCATION", opportunity: "Open to employment, freelance work, and project collaborations.", focus: "FOCUS",
    focusText: "Web development, Android, computer vision, and machine learning.", skillsTitle: "Skills",
    skillsSubtitle: "A mix of technical and interpersonal skills I bring to work and collaboration.",
    softSkills: "Soft Skills", softSkillsTitle: "Communication, leadership, and collaboration for healthier teams",
    projectsTitle: "Featured Projects", projectsSubtitle: "A selection of projects that reflect my skills and interests.", projectDetails: "Project details",
    educationTitle: "Education & Activities", educationSubtitle: "My academic, organizational, and personal development journey.",
    timeline: [
      { period: "Higher Education", title: 'UPN "Veteran" Jakarta', text: "Pursuing my education and developing technology projects as part of my academic journey." },
      { period: "October 2024 – February 2025", title: "Full Stack Development Intern", organization: "PT. Cenplus Komputer Senter", location: "Roseville SOHO & Suite, 11th Floor No. 1137, Sunburst CBD Lot 1.8, BSD City, Tangerang", text: "Interned at an education and software company, focusing on full-stack development and applying web skills to build digital solutions." },
      { period: "Organizational Experience · 1 Term", title: "Training Staff — VIMAVEJA", text: "Contributed to VIMAVEJA (Veteran Jakarta Student Volleyball) by planning a year of training sessions, leading and supervising practices, and coordinating matches with students from other campuses. I also reviewed the team's gaps to shape future training. This experience strengthened my planning, team coordination, progress tracking, and continuous evaluation skills—useful when managing IT projects and improving solutions iteratively." },
      { period: "Organization & Activities", title: "Paskibraka & Scouts", text: "Active in personal development, discipline, teamwork, and organizational activities." },
      { period: "Project Research", title: "MobileNetV2 + Android", text: "Developed applied research on CNN-based tuna freshness classification and its implementation with TensorFlow Lite on Android." }
    ],
    connect: "LET'S CONNECT", contactTitle: "Have a project or opportunity to discuss?",
    contactText: "I'm open to conversations, collaboration, and new opportunities.", chatWhatsapp: "Chat on WhatsApp",
    copyright: "All rights reserved.", backTop: "Back to top", theme: "Toggle theme", menu: "Menu", language: "Language"
  }
};

function App() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [language, setLanguage] = useState("id");
  const t = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  useEffect(() => {
    const sections = ["home", "about", "skills", "projects", "education", "contact"];
    const onScroll = () => {
      const y = window.scrollY + 160;
      let current = "home";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="app">
      <header className="navbar">
        <div className="container nav-inner">
          <button className="brand" onClick={() => go("home")} aria-label={t.home}>
            <span className="brand-mark">AK</span>
            <span>Andes<span className="accent">.</span></span>
          </button>

          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            { ["home", "about", "skills", "projects", "education", "contact"].map((id, index) => (
              <button
                key={id}
                className={active === id ? "nav-link active" : "nav-link"}
                onClick={() => go(id)}
              >
                {t.nav[index]}
              </button>
            ))}
          </nav>

          <div className="nav-actions">
            <div className="language-switch" role="group" aria-label={t.language}>
              <button className={language === "id" ? "language-option selected" : "language-option"} onClick={() => setLanguage("id")} aria-pressed={language === "id"}>ID</button>
              <button className={language === "en" ? "language-option selected" : "language-option"} onClick={() => setLanguage("en")} aria-pressed={language === "en"}>EN</button>
            </div>
            <button className="icon-btn" onClick={() => setDark(!dark)} aria-label={t.theme}>
              {dark ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label={t.menu}>
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section id="home" className="hero section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow"><span className="status-dot" /> {t.available}</div>
              <p className="hero-kicker">{t.hello}</p>
              <h1>
                Andes <span className="gradient-text">Kurnia.</span>
              </h1>
              <h2 className="hero-role">{t.role}</h2>
              <p className="hero-text">{t.intro}</p>
              <div className="hero-meta">
                <span><MapPin size={15} /> Indonesia</span>
                <span><Code2 size={15} /> {t.webAndroid}</span>
                <span><BrainCircuit size={15} /> Machine Learning</span>
              </div>
              <div className="hero-buttons">
                <button className="btn primary" onClick={() => go("projects")}>
                  {t.viewProjects} <ArrowUpRight size={18} />
                </button>
                <button className="btn secondary" onClick={() => go("contact")}>
                  {t.contactMe}
                </button>
              </div>
              <div className="social-row">
                <a href="https://www.instagram.com/andes_k27/" target="_blank" rel="noreferrer"><Instagram size={19} /> Instagram</a>
                <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={19} /> LinkedIn</a>
                <a href="mailto:emailanda@example.com"><Mail size={19} /> Email</a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="orb orb-one" />
              <div className="orb orb-two" />
              <div className="profile-card">
                <div className="profile-label"><span>{t.profile}</span><span>01</span></div>
                <div className="profile-photo">
                  <img src="/assets/WhatsApp Image 2026-09-16 at 2.39.56 PM.jpeg" alt="Andes Kurnia" />
                </div>
                <div className="profile-info">
                  <h3>Andes Kurnia</h3>
                  <p>{t.developer}</p>
                </div>
              </div>
            </div>
          </div>
          <button className="scroll-cue" onClick={() => go("about")}><ChevronDown size={20} /></button>
        </section>

        <section id="about" className="section">
          <div className="container">
            <SectionHeading number="01" title={t.aboutTitle} subtitle={t.aboutSubtitle} />
            <div className="about-grid">
              <div className="about-card large-card">
                <span className="card-label">PROFILE</span>
                <h3>{t.aboutHeadline}</h3>
                <p>{t.aboutOne}</p>
                <p>{t.aboutTwo}</p>
                <p>{t.aboutThree}</p>
              </div>
              <div className="about-card">
                <MapPin size={22} className="card-icon" />
                <span className="card-label">{t.location}</span>
                <h3>Indonesia</h3>
                <p>{t.opportunity}</p>
              </div>
              <div className="about-card">
                <Code2 size={22} className="card-icon" />
                <span className="card-label">{t.focus}</span>
                <h3>Build · Learn · Improve</h3>
                <p>{t.focusText}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section muted-section">
          <div className="container">
            <SectionHeading number="02" title={t.skillsTitle} subtitle={t.skillsSubtitle} />
            <div className="skills-layout">
              <div className="skills-stack left-stack">
                <div className="soft-skills-panel">
                  <div className="soft-skills-header">
                    <span className="soft-label">{t.softSkills}</span>
                    <h4>{t.softSkillsTitle}</h4>
                  </div>
                  <div className="soft-skills-grid">
                    {softSkills.map((skill) => (
                      <div className="soft-skill-item" key={skill.name}>
                        <span className="soft-skill-icon">{skill.icon}</span>
                        <span>{skill.name[language]}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="skills-intro empty-intro" aria-hidden="true" />
              </div>

              <div className="skills-list">
                {skills.map((skill, index) => (
                  <div className="skill-logo" key={skill.name}>
                    <div className="skill-logo-top">
                      <span className="skill-number">{String(index + 1).padStart(2, "0")}</span>
                      <span className="skill-name">{skill.name}</span>
                    </div>
                    <div className="skill-image-wrap">
                      <img src={skill.logo} alt={`${skill.name} logo`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="container">
            <SectionHeading number="03" title={t.projectsTitle} subtitle={t.projectsSubtitle} />
            <div className="project-grid">
              {projects.map((project, i) => {
                const Icon = project.icon;
                return (
                  <article className="project-card" key={project.title}>
                    <div className="project-top">
                      <div className="project-icon"><Icon size={23} /></div>
                      <span>0{i + 1}</span>
                    </div>
                    <span className="project-category">{project.category[language]}</span>
                    <h3>{project.title[language]}</h3>
                    <p>{project.description[language]}</p>
                    <div className="tags">
                      {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                    <a href={project.link}>{t.projectDetails} <ArrowUpRight size={16} /></a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="education" className="section muted-section">
          <div className="container">
            <SectionHeading number="04" title={t.educationTitle} subtitle={t.educationSubtitle} />
            <div className="timeline">
              {t.timeline.map((item, index) => {
                const icons = [<GraduationCap />, <Code2 />, <Award />, <Award />, <BrainCircuit />];
                return <TimelineItem key={item.title} icon={icons[index]} {...item} />;
              })}
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="container">
            <div className="contact-card">
              <div>
                <span className="eyebrow">{t.connect}</span>
                <h2>{t.contactTitle}</h2>
                <p>{t.contactText}</p>
              </div>
              <div className="contact-links">
                <a href="mailto:andeskurnia27@gmail.com"><Mail size={19} /><span><small>Email</small>andeskurnia27@gmail.com</span></a>
                <a href="https://wa.me/6281278268188" target="_blank" rel="noreferrer"><Phone size={19} /><span><small>WhatsApp</small>{t.chatWhatsapp}</span></a>
                <a href="https://www.instagram.com/andes_k27/" target="_blank" rel="noreferrer"><Instagram size={19} /><span><small>Instagram</small>@andes_k27</span></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} Andes Kurnia. {t.copyright}</span>
          <button onClick={() => go("home")}>{t.backTop} ↑</button>
        </div>
      </footer>
    </div>
  );
}

function SectionHeading({ number, title, subtitle }) {
  return (
    <div className="section-heading">
      <span className="section-number">{number}</span>
      <div>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
    </div>
  );
}

function TimelineItem({ icon, year, title, text, organization, location }) {
  return (
    <div className="timeline-item">
      <div className="timeline-icon">{icon}</div>
      <div className="timeline-content">
        <span>{year}</span>
        <h3>{title}</h3>
        {organization && <h4 className="timeline-organization">{organization}</h4>}
        {location && <p className="timeline-location"><MapPin size={14} />{location}</p>}
        <p>{text}</p>
      </div>
    </div>
  );
}

export default App;