import { useState, useEffect, useMemo } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Bot, Code2, Globe, Cpu, CheckCircle2 } from 'lucide-react';
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import './App.css';

function App() {
  const [init, setInit] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [logoTilt, setLogoTilt] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 1000], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 600], [1, 0]);
  const logoScale = useTransform(scrollY, [0, 400], [1, 0.8]);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });

    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });

      // Calculate 3D tilt based on mouse position for the logo
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const tiltX = ((e.clientY - centerY) / centerY) * -15; // Max 15 degree tilt
      const tiltY = ((e.clientX - centerX) / centerX) * 15;

      setLogoTilt({ x: tiltX, y: tiltY });
    };

    // Idle Auto-Scroll Logic
    let idleTimer = null;
    let animationFrameId = null;
    let isAutoScrolling = false;

    const startAutoScroll = () => {
      isAutoScrolling = true;
      const scrollSpeed = 0.8; // Smooth cinematic scroll speed

      const scrollAnimation = () => {
        if (!isAutoScrolling) return;

        // Check if we hit the bottom of the page
        if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 2) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          // Pause at the top for a moment before resuming
          setTimeout(() => {
            if (isAutoScrolling) animationFrameId = requestAnimationFrame(scrollAnimation);
          }, 2000);
          return;
        } else {
          window.scrollBy(0, scrollSpeed);
        }
        animationFrameId = requestAnimationFrame(scrollAnimation);
      };

      animationFrameId = requestAnimationFrame(scrollAnimation);
    };

    const resetIdleTimer = (e) => {
      // Don't reset if the event is a scroll triggered by our auto-scroller
      if (e?.type === 'scroll' && isAutoScrolling) return;

      isAutoScrolling = false;
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if (idleTimer) clearTimeout(idleTimer);

      idleTimer = setTimeout(() => {
        startAutoScroll();
      }, 20000); // 20 seconds threshold
    };

    // Initialize the timer
    resetIdleTimer();

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);

    // Add interaction listeners for idle timer
    window.addEventListener('mousemove', resetIdleTimer);
    window.addEventListener('scroll', resetIdleTimer);
    window.addEventListener('keydown', resetIdleTimer);
    window.addEventListener('click', resetIdleTimer);
    window.addEventListener('touchstart', resetIdleTimer);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);

      if (idleTimer) clearTimeout(idleTimer);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);

      window.removeEventListener('mousemove', resetIdleTimer);
      window.removeEventListener('scroll', resetIdleTimer);
      window.removeEventListener('keydown', resetIdleTimer);
      window.removeEventListener('click', resetIdleTimer);
      window.removeEventListener('touchstart', resetIdleTimer);
    };
  }, []);

  const particlesOptions = useMemo(() => ({
    background: {
      color: {
        value: "transparent",
      },
    },
    fpsLimit: 120,
    interactivity: {
      events: {
        onClick: { enable: true, mode: "push" },
        onHover: { enable: true, mode: "repulse" },
      },
      modes: {
        push: { quantity: 4 },
        repulse: { distance: 150, duration: 0.4 },
      },
    },
    particles: {
      color: { value: "#4f46e5" },
      links: {
        color: "#00f0ff",
        distance: 150,
        enable: true,
        opacity: 0.2,
        width: 1,
      },
      move: {
        direction: "none",
        enable: true,
        outModes: { default: "bounce" },
        random: false,
        speed: 1,
        straight: false,
      },
      number: {
        density: { enable: true, area: 800 },
        value: 100,
      },
      opacity: { value: 0.4 },
      shape: { type: "circle" },
      size: { value: { min: 1, max: 3 } },
    },
    detectRetina: true,
  }), []);

  // Framer Motion Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const scaleUp = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  };

  return (
    <div className="App">
      {/* Scroll Progress Bar */}
      <motion.div className="progress-bar" style={{ scaleX }} />

      {/* Magic Cursor Light */}
      <motion.div
        className="cursor-glow"
        animate={{
          x: mousePosition.x - 300,
          y: mousePosition.y - 300,
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.5 }}
      />

      {/* Next Gen Live Background Elements */}
      <div className="bg-animation">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="hero-video-bg"
        >
          <source src="/hero_bg.mp4" type="video/mp4" />
        </video>
        {init && (
          <Particles
            id="tsparticles"
            options={particlesOptions}
          />
        )}
        <div className="grid-floor"></div>
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
      </div>

      {/* Navbar */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <motion.a
          href="#"
          className="brand"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img src="/vetri_logo_transparent.png" alt="Vetri Logo" style={{ width: '50px', height: 'auto', borderRadius: '6px', filter: 'drop-shadow(0 0 5px rgba(255,255,255,0.8)) hue-rotate(-10deg) brightness(1.2)' }} />
          Vetri<span>Automations</span>
        </motion.a>
        <motion.div
          className="nav-links"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <a href="#about" className="nav-link">About Core</a>
          <a href="#projects" className="nav-link">AI Solutions</a>
          <a href="#contact" className="nav-link">Partner</a>
        </motion.div>
      </nav>

      {/* Hero Section */}
      <motion.section
        className="hero"
        style={{ opacity: heroOpacity }}
      >
        <motion.div
          className="hero-content"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          {/* THE GIANT LOGO */}
          <motion.div
            variants={scaleUp}
            className="hero-logo-wrapper"
            style={{
              rotateX: logoTilt.x,
              rotateY: logoTilt.y,
              scale: logoScale,
              transformPerspective: 1200
            }}
          >
            <img src="/vetri_logo_transparent.png" className="hero-logo" alt="Vetri Automations Huge Transparent Logo" />
          </motion.div>

          <motion.div variants={fadeUp} className="hero-pill">
            <Bot size={16} style={{ display: 'inline', marginRight: 8, transform: 'translateY(2px)' }} />
            Pioneering Enterprise AI
          </motion.div>

          <motion.h1 variants={fadeUp} className="hero-title">
            Transforming Into An <br />
            <span className="gradient-text">Automated Generation</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="hero-desc">
            Vetri Automations is the leading startup unleashing hyper-intelligent apps, deep ML/NLP solutions, and ultra-premium commercial platforms.
          </motion.p>

          <motion.div variants={fadeUp} className="hero-actions">
            <a href="#projects" className="btn-primary">
              View AI Solutions <ArrowRight size={20} style={{ marginLeft: 10 }} />
            </a>
            <a href="#contact" className="btn-outline">
              Initialize Contact
            </a>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* About Section */}
      <section id="about" className="section container">
        <div className="about-grid">
          <motion.div
            className="about-text"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.h2 variants={fadeUp}>Empowering the <br /><span className="gradient-text">Industrial Revolution</span></motion.h2>
            <motion.p variants={fadeUp}>
              At Vetri Automations, we don't just write code—we construct self-sustaining, intelligent ecosystems. From autonomous data pipelines to predictive machine learning engines, our mission is to inject raw automation into the veins of the modern industry.
            </motion.p>
            <motion.div variants={fadeUp} className="about-stats">
              <div className="stat-item">
                <h3>99.9%</h3>
                <p>Uptime & Reliability</p>
              </div>
              <div className="stat-item">
                <h3>10x</h3>
                <p>Workflow Acceleration</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div style={{ y: yParallax }}>
            <motion.div
              className="about-visual"
              initial={{ opacity: 0, rotateX: 20, y: 100 }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              <div className="mockup-ui">
                <div className="mockup-header">
                  <div className="dot"></div>
                  <div className="dot"></div>
                  <div className="dot"></div>
                </div>
                <div className="mockup-body">
                  <div className="skeleton-line w-full"></div>
                  <div className="skeleton-line w-3-4"></div>
                  <div className="skeleton-line w-full" style={{ opacity: 0.5, marginTop: 10 }}></div>
                  <div className="skeleton-line w-1-2"></div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section container">
        <motion.div
          className="projects-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
        >
          <h2>Core <span className="gradient-text">Architecture</span></h2>
          <p>We forge highly scalable, deeply intelligent commercial engines. Superior technology, radically accessible pricing.</p>
        </motion.div>

        <div className="projects-grid">
          {/* Project 1 */}
          <motion.div
            className="project-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            style={{ y: useTransform(scrollYProgress, [0.3, 0.8], [0, -40]) }}
          >
            <div className="project-icon">
              <Cpu size={40} />
            </div>
            <h3>ML & NLP Engines</h3>
            <p>Custom trained artificial intelligence dedicated to data extraction, predictive analysis, and contextual human-language understanding.</p>
            <div className="project-features">
              <span className="feature-tag">Neural Architectures</span>
              <span className="feature-tag">LLM Integration</span>
            </div>
            <div className="pricing-tag">
              <CheckCircle2 size={24} color="#00f0ff" style={{ flexShrink: 0 }} />
              <span>Fractional cost compared to standard AI firms.</span>
            </div>
          </motion.div>

          {/* Project 2 */}
          <motion.div
            className="project-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ delay: 0.2 }}
            style={{ y: useTransform(scrollYProgress, [0.3, 0.8], [0, -80]) }}
          >
            <div className="project-icon">
              <Code2 size={40} />
            </div>
            <h3>Commercial Apps</h3>
            <p>High-octane mobile & desktop ecosystems coded for absolute fluidity. We build experiences that dominate app stores.</p>
            <div className="project-features">
              <span className="feature-tag">Flutter Core</span>
              <span className="feature-tag">Global Scalability</span>
            </div>
            <div className="pricing-tag">
              <CheckCircle2 size={24} color="#4f46e5" style={{ flexShrink: 0 }} />
              <span>Unmatched build quality at reduced overhead.</span>
            </div>
          </motion.div>

          {/* Project 3 */}
          <motion.div
            className="project-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ delay: 0.4 }}
            style={{ y: useTransform(scrollYProgress, [0.3, 0.8], [0, -120]) }}
          >
            <div className="project-icon">
              <Globe size={40} />
            </div>
            <h3>Premium Web Portals</h3>
            <p>Breathtaking, GPU-accelerated web platforms exactly like this one. Designed to completely paralyze competition.</p>
            <div className="project-features">
              <span className="feature-tag">React / Node.js</span>
              <span className="feature-tag">Live Motion UI</span>
            </div>
            <div className="pricing-tag">
              <CheckCircle2 size={24} color="#ff007f" style={{ flexShrink: 0 }} />
              <span>Super premium. Super affordable pricing.</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section container contact-section">
        <motion.div
          className="contact-card"
          initial={{ opacity: 0, scale: 0.9, y: 100 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, type: "spring", bounce: 0.4 }}
        >
          <h2>Ready To <span className="gradient-text">Automate?</span></h2>
          <p>Don't be left behind in the manual era. Connect with Vetri Automations right now to deploy next-generation infrastructure into your enterprise.</p>

          <div style={{ marginBottom: '50px', fontSize: '1.3rem', color: '#fff' }}>
            <div style={{ margin: '15px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
              <span style={{ color: '#00f0ff', fontWeight: 'bold' }}>Email:</span> bvijayakumar493@gmail.com
            </div>
            <div style={{ margin: '15px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
              <span style={{ color: '#00f0ff', fontWeight: 'bold' }}>Phone:</span> +91 6369150963
            </div>
          </div>

          <motion.a
            href="mailto:contact@vetriautomations.com"
            className="btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Initialize Deployment <Bot size={20} style={{ marginLeft: 10 }} />
          </motion.a>
        </motion.div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Vetri Automations. All Systems Operational. Enhancing the current industry.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
