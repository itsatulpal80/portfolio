import React from 'react';
import {
  Github,
  Twitter,
  Linkedin,
  Mail,
  ExternalLink,
  ChevronRight,
  Layout,
  Smartphone,
  Database,
  Code2,
  FileText,
  Briefcase,
  GraduationCap,
  Globe,
  Award,
  Video,
  CreditCard,
  Building2,
  Server,
  Cloud,
  Terminal,
  Layers
} from 'lucide-react';
import { motion } from 'framer-motion';

const App = () => {
  const socialLinks = [
    { name: 'Twitter', icon: <Twitter size={18} />, url: 'https://twitter.com/itsatulpal80' },
    { name: 'GitHub', icon: <Github size={18} />, url: 'https://github.com/itsatulpal80' },
    { name: 'LinkedIn', icon: <Linkedin size={18} />, url: 'https://linkedin.com/in/atulpal80' },
  ];

  const projects = [
    {
      title: 'Multi-Party Video Conferencing (React Native)',
      description: 'WebRTC-based application supporting 10-15 peer connections with mesh architecture. Configured STUN/TURN servers on AWS EC2.',
      tags: ['WebRTC', 'AWS S3', 'Elasticsearch', 'STUN/TURN'],
      link: 'https://your-video-app.com', // 👈 add this
      icon: <Video className="accent-text" />,
    },
    {
      title: 'Automotive E-Commerce Platform',
      description: 'Developed a full-stack e-commerce platform using Next.js (App Router) with server-side rendering (SSR) and optimized performance.',
      tags: ['Next.js', 'React', 'SSR', 'TypeScript'],
      link: 'https://tirebossnb.ca/', // 👈 add this
      icon: <Globe className="accent-text" />,
    },
    {
      title: 'Temple Service Platform',
      description: 'Full-stack platform with JWT-based RBAC (Admin, Priest, Devotee) and real-time dashboard analytics.',
      tags: ['TypeScript', 'JWT', 'RBAC', 'Express'],
      link: 'https://your-temple-app.com', // 👈 add this
      icon: <Building2 className="accent-text" />,
    },
    {
      title: 'Travel Booking Platform (Route It UAE) - In Development',
      description: 'Developed a scalable full-stack travel platform with dynamic admin panel, optimized APIs (pagination, filtering), Prisma ORM, and VPS deployment.',
      tags: ['Next.js', 'Node.js', 'Prisma', 'SQL', 'VPS', 'Nodemailer'],
      link: 'https://routeituae.com/', // 👈 replace
      icon: <Globe className="accent-text" />,
    },
    {
      title: 'Crochet E-Commerce Store',
      description: 'Customized Shopify-based e-commerce store with responsive UI, product catalog setup, and optimized user experience for conversions.',
      tags: ['Shopify', 'E-commerce', 'UI/UX', 'Customization'],
      link: 'https://thecalmcrochet.myshopify.com/',
      icon: <Globe className="accent-text" />,
    },

  ];

  const skillGroups = [
    { title: 'Frontend', skills: ['React.js', 'TypeScript', 'Next.js', 'React Native', 'HTML5', 'CSS3'] },
    { title: 'Backend & APIs', skills: ['Node.js', 'Express.js', 'RESTful APIs', 'MVC Architecture', 'WebRTC'] },
    { title: 'Databases', skills: ['MongoDB', 'MySQL', 'Elasticsearch'] },
    { title: 'Cloud / AWS', skills: ['EC2', 'S3', 'Nginx', 'STUN/TURN'] },
    { title: 'DevOps', skills: ['GitHub Actions', 'Vercel', 'Git'] },
    { title: 'Tools & Concepts', skills: ['Postman', 'RBAC', 'OOP', 'Responsive Design'] }
  ];

  const certifications = [
    'Full Stack Web Development — MERN Stack',
    'Data Structures and Algorithms in C++',
    'Microsoft Certified Administrator: Windows Server 2025'
  ];

  return (
    <div className="container fade-in">
      <nav className="nav">
        <div className="nav-brand">
          <span className="accent-text">//</span> ATUL PAL
        </div>
        <div className="nav-links">
          <a href="#about" className="nav-link">About</a>
          <a href="#experience" className="nav-link">Experience</a>
          <a href="#projects" className="nav-link">Projects</a>
          <a href="#contact" className="nav-link">Contact</a>
          <a
            href="/resume.pdf"
            download="Atul_Pal_Resume.pdf"
            className="resume-btn"
          >
            Resume
          </a>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-text"
          >
            <div className="exp-date accent-text" style={{ fontWeight: '600', marginBottom: '1rem' }}>FULL STACK ENGINEER</div>
            <h1 className="hero-title">
              I build <span className="accent-text">scalable</span> web & mobile solutions.
            </h1>
            <p className="hero-description">
              Full Stack Engineer with 1.5+ years of experience specializing in the <strong>MERN stack</strong> and <strong>TypeScript</strong>. Expert in <strong>WebRTC</strong> for real-time communication and building robust <strong>AWS-powered</strong> cloud architectures.
            </p>
            <div className="wave-divider"></div>

            <div className="social-links">
              {socialLinks.map((link) => (
                <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" className="social-link">
                  {link.icon} {link.name}
                </a>
              ))}
            </div>

            <div style={{ marginTop: '3rem' }}>
              <p className="secondary-text">Say hello</p>
              <p style={{ marginTop: '0.5rem' }}>
                <a href="mailto:atulpal773@gmail.com" className="accent-text" style={{ fontSize: '1.2rem', fontWeight: '500' }}>atulpal773@gmail.com</a>
              </p>
            </div>
          </motion.div>

          <motion.div
            className="hero-image-container"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="hero-image-styled">
              <img src="/images/IMG_3769.jpg" alt="Atul Pal" className="hero-img" />
              <div className="yellow-glow"></div>
              <div className="stylized-lines">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      <section id="projects">
        <h2 className="section-title">Professional & Personal Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="project-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="project-icon-box">
                {project.icon}
              </div>
              <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.8rem' }}>{project.title}</h3>
              <p className="secondary-text" style={{ fontSize: '0.9rem', marginBottom: '1.5rem', lineHeight: '1.5' }}>
                {project.description}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                {project.tags.map(tag => (
                  <span key={tag} className="project-tag">{tag}</span>
                ))}
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="accent-text"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.9rem',
                  textDecoration: 'none',
                  fontWeight: '600'
                }}
              >
                View Project <ExternalLink size={14} />
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="experience">
        <h2 className="section-title">Work Experience</h2>
        <div className="section-content">
          <div className="experience-zigzag">
            {/* Experience Item 1: OncyTech */}
            <motion.div
              className="zigzag-item"
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="experience-item">
                <p className="exp-date">Oct 2025 – Present</p>
                <h3 className="exp-role">Software Engineer</h3>
                <p className="exp-company">OncyTech</p>
                <ul className="secondary-text" style={{ paddingLeft: '1.2rem', marginTop: '1rem' }}>
                  <li>Worked on building and maintaining production-level scalable applications with real-time communication features.</li>
                  <li>Collaborated on system architecture design and performance optimization for high-traffic applications.</li>
                  <li>Managed and deployed services on AWS (EC2, S3) ensuring reliability and scalability.</li>
                  <li>Led and coordinated a small development team, handling task distribution, code reviews, and delivery timelines.</li>
                  <li>Improved application performance and data handling using optimized backend logic and Elasticsearch</li>
                </ul>
              </div>
              <div className="zigzag-visual">
                <div className="visual-card">
                  <img src="/images/IMG_4395.jpg" alt="Experience" className="visual-img" />
                </div>
              </div>
            </motion.div>

            {/* Experience Item 2: Orrizonte */}
            <motion.div
              className="zigzag-item reverse"
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="experience-item">
                <p className="exp-date">Jul 2024 – Sep 2025</p>
                <h3 className="exp-role">Software Engineer</h3>
                <p className="exp-company">Orrizonte Technologies Pvt. Ltd</p>
                <ul className="secondary-text" style={{ paddingLeft: '1.2rem', marginTop: '1rem' }}>
                  <li>Developed and maintained a full-stack Temple Service platform using TypeScript, contributing to end-to-end feature delivery.</li>
                  <li>Implemented secure JWT-based authentication and RBAC for multiple user roles.</li>
                  <li>Collaborated on building admin panel features including user management and donation workflows.</li>
                  <li>Optimized frontend performance in React.js, reducing page load time by 25%.</li>
                  <li>Revamped a legacy React Native application, improving stability and user experience by 40%.</li>
                </ul>
              </div>
              <div className="zigzag-visual">
                <div className="visual-card">
                  <img
                    src="/images/PHOTO-2026-04-05-15-48-45.jpg"
                    alt="Experience"
                    className="visual-img"
                    style={{ objectPosition: 'center 30%' }}
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="skills">
        <h2 className="section-title">Technical Expertise</h2>
        <div className="skills-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              style={{ background: 'rgba(255,255,255,0.02)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}
            >
              <h4 style={{ color: 'var(--accent-color)', marginBottom: '1rem', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{group.title}</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                {group.skills.map(s => (
                  <span key={s} style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>{s}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', marginTop: '4rem' }}>
        <section>
          <h3 className="section-title" style={{ fontSize: '1.5rem' }}>Education</h3>
          <div className="experience-item" style={{ borderLeft: 'none', paddingLeft: 0 }}>
            <div className="exp-role">B.Tech - Computer Science</div>
            <div className="exp-company" style={{ fontSize: '1rem' }}> Mahatama Gandhi Mission's College</div>
            <div className="exp-date">2021 – 2025</div>
          </div>
        </section>

        <section>
          <h3 className="section-title" style={{ fontSize: '1.5rem' }}>Certifications</h3>
          <ul style={{ listStyle: 'none', color: 'var(--text-secondary)' }}>
            {certifications.map((cert, i) => (
              <li key={i} style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Award size={18} className="accent-text" />
                <span style={{ fontSize: '0.95rem' }}>{cert}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section id="contact" style={{ textAlign: 'center', padding: '8rem 0' }}>
        <h2 className="section-title">Let's Build Something Together</h2>
        <p className="secondary-text" style={{ maxWidth: '600px', margin: '1rem auto' }}>
          Currently open to Software Engineering opportunities and exciting side projects.
        </p>
        <div className="wave-divider" style={{ margin: '2rem auto' }}></div>
        <div style={{ marginTop: '2rem' }}>
          <a
            href="mailto:atulpal773@gmail.com"
            className="project-card"
            style={{
              padding: '1rem 2rem',
              border: '1px solid var(--accent-color)',
              borderRadius: '30px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.75rem',
              color: 'var(--accent-color)',
              textDecoration: 'none'
            }}
          >
            <Mail size={20} />
            <span style={{ fontWeight: '600' }}>atulpal773@gmail.com</span>
          </a>
        </div>
      </section>

      <footer className="footer">
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '1.5rem' }}>
          {socialLinks.map(l => (
            <a key={l.name} href={l.url} className="social-link" style={{ fontSize: '1.2rem' }}>{l.icon}</a>
          ))}
        </div>
        <p style={{ letterSpacing: '0.05em', fontSize: '0.9rem', opacity: 0.8 }}>
          Designed and Developed by <span className="accent-text" style={{ fontWeight: '600' }}>ATUL PAL</span>
        </p>
        <p style={{ marginTop: '0.5rem', fontSize: '0.8rem', opacity: 0.5 }}>© 2024 • Built with React & Heart</p>
      </footer>
    </div>
  );
};

export default App;
