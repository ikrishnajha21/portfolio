const fs = require('fs');
const path = require('path');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <script>
    window.addEventListener('error', function(e) {
      if (e.message && (e.message.includes('Script error.') || e.message.includes('Unexpected token') || e.message.includes('cross-origin'))) {
        e.stopImmediatePropagation();
        e.preventDefault();
      }
    }, true);
  </script>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>KRISHNA JHA — Software Engineering Portfolio</title>
  <meta name="description" content="Krishna Jha — Software Engineering student at the University of Mumbai building practical MERN &amp; database-backed applications and growing into backend &amp; cloud engineering.">
  <meta property="og:title" content="KRISHNA JHA — Software Engineering Portfolio">
  <meta property="og:description" content="Software engineering student focused on backend development, practical full-stack builds (MERN, MongoDB, PostgreSQL), and growing toward Java, Spring Boot, and cloud systems.">
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🕷</text></svg>">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fragment+Mono:ital@0;1&family=Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css?v=4.0">

  <style>
    /* ── Seamless Multi-Section Scroll Flow Structure (Hero Untouched) ── */
    html, body {
      width: 100%;
      height: auto;
      overflow-x: hidden;
      overflow-y: auto;
      background: #ebebeb;
      scroll-behavior: auto !important;
    }

    #hero-section {
      position: relative;
      width: 100%;
      height: 100vh;
      overflow: hidden;
      background: #ebebeb;
      contain: layout style;
    }

    #hero {
      position: absolute;
      top: 0; left: 0; width: 100%; height: calc(100% + 80px);
      border: none;
      z-index: 1;
    }

    .page-nav {
      position: absolute; bottom: 18px; left: 28px;
      z-index: 100; display: flex; gap: 18px;
    }
    .page-nav a {
      font-size: 11px; font-weight: 500;
      letter-spacing: 0.1em; text-transform: uppercase;
      color: #555; transition: color 0.2s;
    }
    .page-nav a:hover { color: #0a0a0a; }

    .scroll-hint {
      position: absolute;
      bottom: 30px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 100;
      cursor: pointer;
      color: #0a0a0a;
      font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
    }
    @keyframes bounce {
      0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
      40% { transform: translateY(-6px); }
      60% { transform: translateY(-3px); }
    }

    .scroll-section {
      position: relative;
      width: 100%;
    }
  </style>
</head>
<body>

  <!-- Page Loader -->
  <div id="page-loader" class="page-loader-overlay" aria-label="Loading portfolio">
    <main id="loader-container">
      <div class="dots">
        <div class="dot"></div><div class="dot"></div><div class="dot"></div><div class="dot"></div><div class="dot"></div>
        <div class="dot"></div><div class="dot"></div><div class="dot"></div><div class="dot"></div><div class="dot"></div>
      </div>
      <div class="dots2">
        <div class="dot2"></div><div class="dot2"></div><div class="dot2"></div><div class="dot2"></div><div class="dot2"></div>
        <div class="dot2"></div><div class="dot2"></div><div class="dot2"></div><div class="dot2"></div><div class="dot2"></div>
      </div>
      <div class="circle"></div>
    </main>
    <div class="loader-brand-footer">
      <span class="loader-brand-name">KRISHNA JHA</span>
      <span class="loader-brand-sep" aria-hidden="true">·</span>
      <span class="serif-italic loader-brand-italic">Portfolio</span>
      <span class="loader-brand-sep" aria-hidden="true">·</span>
      <span class="loader-progress-pct" id="loader-progress-pct">00%</span>
    </div>
    <div class="loader-track" aria-hidden="true"><div class="loader-track-fill"></div></div>
  </div>

<div class="scroll-container">

  <!-- ── Header (Sticky Architectural Navbar, Appears Post-Hero) ── -->
  <header class="site-header nav-hidden">
    <div class="site-header-inner">
      <div class="header-brand-wrap">
        <a href="#hero-section" class="logo">KRISHNA JHA</a>
        <span class="header-clock mono-meta" id="header-ist-clock" aria-label="Local time in Mumbai">MUMBAI · --:-- IST</span>
      </div>

      <nav class="header-nav" aria-label="Page links">
        <a href="#about"        class="header-nav-link" id="h-about">01 ABOUT</a>
        <a href="#projects"     class="header-nav-link" id="h-projects">02 BUILDS</a>
        <a href="#achievements" class="header-nav-link" id="h-achievements">03 HONORS</a>
        <a href="#blog-section" class="header-nav-link" id="h-blog">04 WRITING</a>
        <a href="#contact"      class="header-nav-link" id="h-contact">05 CONTACT</a>
      </nav>

      <div class="header-actions">
        <a href="https://github.com/ikrishnajha21" target="_blank" rel="noopener noreferrer" class="header-action-link" id="nav-github">GITHUB</a>
        <a href="https://leetcode.com/u/krishna217/" target="_blank" rel="noopener noreferrer" class="header-action-link" id="nav-leetcode">LEETCODE</a>
        <a href="#contact" class="header-action-cta" id="nav-talk">
          <span>LET'S TALK</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <path d="M7 17L17 7M17 7H8M17 7V16"/>
          </svg>
        </a>
      </div>
    </div>
  </header>

  <!-- ── 1. Hero Section (STRICTLY UNTOUCHED Framer Experience) ── -->
  <section id="hero-section">
    <iframe id="hero" src="https://portfoliokkkk.framer.website/" title="Krishna Jha — Hover Reveal" allow="autoplay; fullscreen" scrolling="no"></iframe>

    <div class="scroll-hint" onclick="if(lenis) lenis.scrollTo('#about'); else document.querySelector('#about').scrollIntoView({behavior: 'smooth'});">
      <span>SCROLL DOWN</span>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="animation: bounce 2s infinite;">
        <path d="M12 5v14M5 12l7 7 7-7"/>
      </svg>
    </div>
  </section>

  <!-- ── 2. About Section (Obsidian Dark Chapter Post-Hero) ── -->
  <div id="about" class="page-shell scroll-section obsidian-band">
    <section class="page-hero editorial-hero dark-hero" aria-label="About heading">
      <div class="editorial-topbar">
        <span class="page-label mono-meta">01 · BACKEND ENGINEERING PROFILE</span>
        <span class="mono-meta editorial-coords live-status-wrap"><span class="live-beacon-dot" aria-hidden="true"></span>MUMBAI, INDIA · <span id="about-ist-clock">--:--:--</span> IST</span>
      </div>
      <h1 class="page-title display-headline">
        BACKEND<br>
        <span class="serif-italic">Engineered,</span><br>
        BUILT TO SCALE
      </h1>
      <p class="hero-subline">
        Software engineering undergraduate at the University of Mumbai — building <span class="serif-italic">reliable</span> full-stack applications and advancing toward cloud engineering.
      </p>
    </section>

    <!-- Bio & Interactive Globe Split -->
    <section class="section dark-section" aria-label="Biography">
      <div class="about-grid">

        <!-- Left: Scrubbed Manifesto + Fact Ledger + 3-Column Stack -->
        <div class="about-left-col">
          <p class="bio-text scrub-manifesto" id="bio-p1">
            I am <strong>Krishna Jha</strong>, an engineering undergraduate at the <strong class="word-accent">University of Mumbai (2025–2029)</strong>, focused on backend engineering, database design, and building practical software systems.
          </p>
          <p class="bio-text scrub-manifesto" id="bio-p2" style="margin-top: 18px;">
            I have hands-on experience developing full-stack applications with the <em class="serif-italic">MERN stack,</em> MongoDB, and PostgreSQL, and I am actively expanding into Java, Spring Boot, Linux, Docker, and cloud deployment alongside freelance work and Computer Society of India leadership.
          </p>

          <!-- Crisp Hairline Fact Ledger -->
          <div class="fact-table" role="table" aria-label="About facts">
            <div class="fact-row">
              <span class="fact-key mono-meta">Education</span>
              <span class="fact-val">University of Mumbai (2025–2029)</span>
            </div>
            <div class="fact-row">
              <span class="fact-key mono-meta">Primary Focus</span>
              <span class="fact-val">Backend Engineering · Full-Stack (MERN)</span>
            </div>
            <div class="fact-row">
              <span class="fact-key mono-meta">Actively Advancing</span>
              <span class="fact-val">Java · Spring Boot · Cloud Engineering · Docker</span>
            </div>
            <div class="fact-row">
              <span class="fact-key mono-meta">Experience</span>
              <span class="fact-val">Freelance Developer (Since 2025) · CSI Technical Member</span>
            </div>
          </div>

          <!-- Technical Stack (Honest Built vs Learning Matrix) -->
          <div class="arsenal-block">
            <div class="mono-meta section-index-label">TECHNICAL STACK &amp; ENGINEERING DIRECTION</div>
            <div class="arsenal-grid">
              <div class="arsenal-group">
                <h3 class="arsenal-cat mono-meta">Core Production Stack</h3>
                <p class="arsenal-items">JavaScript · React.js · Node.js · Express.js · MongoDB · PostgreSQL · RESTful APIs · Git &amp; GitHub</p>
              </div>
              <div class="arsenal-group">
                <h3 class="arsenal-cat mono-meta">Actively Learning</h3>
                <p class="arsenal-items">Java · Spring Boot · Backend Architecture · Cloud Services · Linux · Docker</p>
              </div>
              <div class="arsenal-group">
                <h3 class="arsenal-cat mono-meta">Computer Science Foundations</h3>
                <p class="arsenal-items">Data Structures &amp; Algorithms · Database Management (DBMS) · Object-Oriented Design · API Design</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Right (Sticky): Standalone Interactive 3D Drag Globe -->
        <div class="about-visual-col">
          <div class="globe-panel">
            <div class="globe-meta-bar">
              <span class="mono-meta">MUMBAI, INDIA · 19.0760° N · 72.8777° E</span>
              <button type="button" class="globe-recenter-btn mono-meta" id="globe-recenter-btn" title="Recenter globe on Mumbai">DRAG GLOBE ↻</button>
            </div>
            <div class="globe-container" id="interactive-globe" aria-label="Interactive 3D wireframe globe — drag to rotate"></div>
            <div class="globe-footer-bar">
              <span class="mono-meta tabular-num" id="globe-coords-readout">AZIMUTH 000° · TILT +019°</span>
              <span class="mono-meta">UTC +05:30 · GLOBAL</span>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- Engineering Milestones Counter Strip -->
    <section class="section dark-section metrics-marvels-section" aria-label="Key milestones">
      <div class="metrics-header-row">
        <span class="mono-meta">TRACK RECORD &amp; CREDENTIALS</span>
        <span class="mono-meta">EDUCATION · HACKATHONS · APPLICATIONS</span>
      </div>
      <div class="metrics-marvels-grid">
        <div class="metric-cell">
          <div class="metric-value tabular-num"><span class="count-up" data-target="4">4</span><span class="metric-suffix">th / 68</span></div>
          <div class="metric-label">Smart India Hackathon 2026</div>
          <div class="metric-sub mono-meta">Internal Round · Team SafeYatra</div>
        </div>
        <div class="metric-cell">
          <div class="metric-value tabular-num"><span class="count-up" data-target="7">7</span><span class="metric-suffix">+</span></div>
          <div class="metric-label">Applications &amp; Prototypes</div>
          <div class="metric-sub mono-meta">MERN · RESTful APIs · Machine Learning</div>
        </div>
        <div class="metric-cell">
          <div class="metric-value tabular-num">2025<span class="metric-suffix">–2029</span></div>
          <div class="metric-label">Engineering Undergraduate</div>
          <div class="metric-sub mono-meta">University of Mumbai</div>
        </div>
        <div class="metric-cell">
          <div class="metric-value tabular-num">CSI<span class="metric-suffix"> MEMBER</span></div>
          <div class="metric-label">Computer Society of India</div>
          <div class="metric-sub mono-meta">Atharva College · Since June 2026</div>
        </div>
      </div>
    </section>

    <!-- Education & Experience Timeline -->
    <section class="section dark-section timeline-section" aria-label="Education and Experience">
      <div class="editorial-split-head">
        <div>
          <span class="mono-meta section-index-label">EDUCATION &amp; EXPERIENCE</span>
          <h2 class="section-title">WHERE I<span class="quote-fallback">'</span>VE <span class="serif-italic">Delivered</span></h2>
        </div>
        <p class="section-aside">Applying computer science fundamentals to client software delivery, backend architecture, and technical workshops.</p>
      </div>

      <div class="timeline">
        <article class="timeline-item" id="exp-1">
          <span class="timeline-date mono-meta">SINCE 2025</span>
          <div class="timeline-body">
            <div class="timeline-title-row">
              <h3 class="timeline-role">FREELANCE DEVELOPER</h3>
              <span class="timeline-company mono-meta">INDEPENDENT · MUMBAI</span>
            </div>
            <p class="timeline-desc">
              Designing and delivering full-stack web applications, RESTful APIs, and database-backed workflows directly aligned with client requirements.
            </p>
          </div>
        </article>

        <article class="timeline-item" id="exp-2">
          <span class="timeline-date mono-meta">SINCE JUNE 2026</span>
          <div class="timeline-body">
            <div class="timeline-title-row">
              <h3 class="timeline-role">TECHNICAL MEMBER · COMPUTER SOCIETY OF INDIA</h3>
              <span class="timeline-company mono-meta">ATHARVA COLLEGE OF ENGINEERING</span>
            </div>
            <p class="timeline-desc">
              Contributing to the student technical chapter through hands-on workshops and collaborative sessions covering Git, web development, React Native, and Data Structures.
            </p>
          </div>
        </article>

        <article class="timeline-item" id="exp-3">
          <span class="timeline-date mono-meta">2025 — 2029</span>
          <div class="timeline-body">
            <div class="timeline-title-row">
              <h3 class="timeline-role">UNDERGRADUATE ENGINEERING STUDENT</h3>
              <span class="timeline-company mono-meta">UNIVERSITY OF MUMBAI</span>
            </div>
            <p class="timeline-desc">
              Building core engineering discipline across Data Structures &amp; Algorithms, Database Management Systems, Object-Oriented Programming, and backend architecture while advancing into Java, Spring Boot, and cloud deployment.
            </p>
          </div>
        </article>
      </div>
    </section>
  </div>

  <!-- ── Light Alabaster Kinetic Manifesto Interlude ── -->
  <section class="scroll-headline-section editorial-light" id="philosophy-highlight-section" aria-label="Philosophy highlight">
    <div class="obsidian-band-inner">
      <div class="mono-meta obsidian-eyebrow">ENGINEERING PHILOSOPHY · EXECUTION &amp; SCALE</div>
      <div class="scroll-headline-container">
        <div class="scroll-headline-words">
          <span class="headline-word">BUILD</span>
          <span class="headline-word serif-italic accent-red">RELIABLE</span>
          <span class="headline-word">SYSTEMS,</span>
          <span class="headline-word">GROW</span>
          <span class="headline-word">INTO</span>
          <span class="headline-word serif-italic accent-red">CLOUD</span>
          <span class="headline-word">ARCHITECTURE.</span>
        </div>
        <div class="manifesto-rule" aria-hidden="true"><div class="manifesto-rule-fill"></div></div>
      </div>
    </div>

    <!-- Velocity-Linked Dual Marquee Ribbons -->
    <div class="scroll-motif-container light-motif" id="scroll-motif-1" aria-hidden="true">
      <div class="scroll-motif-track">
        <div class="scroll-motif-text">BACKEND ENGINEERING — NODE.JS &amp; EXPRESS.JS — POSTGRESQL &amp; MONGODB — RESTFUL APIS — JAVA &amp; SPRING BOOT (LEARNING) — &nbsp;</div>
        <div class="scroll-motif-text">BACKEND ENGINEERING — NODE.JS &amp; EXPRESS.JS — POSTGRESQL &amp; MONGODB — RESTFUL APIS — JAVA &amp; SPRING BOOT (LEARNING) — &nbsp;</div>
      </div>
    </div>
    <div class="scroll-motif-container light-motif" id="scroll-motif-2" aria-hidden="true">
      <div class="scroll-motif-track">
        <div class="scroll-motif-text">UNIVERSITY OF MUMBAI — SMART INDIA HACKATHON 2026 (4TH OF 68) — TCS BHARAT YUVAi FINALIST — ISRO HACKATHON — LINUX &amp; DOCKER — &nbsp;</div>
        <div class="scroll-motif-text">UNIVERSITY OF MUMBAI — SMART INDIA HACKATHON 2026 (4TH OF 68) — TCS BHARAT YUVAi FINALIST — ISRO HACKATHON — LINUX &amp; DOCKER — &nbsp;</div>
      </div>
    </div>
  </section>

  <!-- ── 3. Selected Works (Obsidian Showcase) & Capabilities + Achievements (Light Chapter) ── -->
  <div id="projects" class="page-shell scroll-section obsidian-band">
    <section class="page-hero editorial-hero dark-hero" aria-label="Projects heading">
      <div class="editorial-topbar">
        <span class="page-label mono-meta">02 · SYSTEMS &amp; PROTOTYPES</span>
        <span class="mono-meta">2025 — 2026 · 07 APPLICATIONS</span>
      </div>
      <h1 class="page-title display-headline">
        ENGINEERED<br>
        <span class="serif-italic">Builds</span>
      </h1>
      <p class="hero-subline">
        Production full-stack applications, algorithmic tools, and hackathon <span class="serif-italic">prototypes</span> across health-tech, climate telemetry, and security.
      </p>
    </section>

    <!-- Featured Showcase Bento Grid (Top 4 Projects) -->
    <section class="section dark-section" aria-label="Featured projects">
      <div class="editorial-split-head" style="margin-bottom: 32px;">
        <span class="mono-meta section-index-label">FEATURED APPLICATIONS &amp; PROTOTYPES</span>
        <span class="mono-meta">SELECT AN ENTRY TO LAUNCH ↗</span>
      </div>

      <div class="featured-bento-grid">

        <article class="featured-card bento-wide" id="feat-1" role="article" aria-label="Project: Arogya-Flow" onclick="window.open('https://arogyaflow.ai.studio', '_blank');">
          <img
            src="assets/images/arogya-flow-featured.jpg"
            alt="Arogya-Flow — intelligent blood bank system"
            loading="lazy"
          >
          <div class="featured-scrim"></div>
          <div class="feat-arrow" aria-hidden="true">
            <svg class="morph-arrow-svg" viewBox="0 0 24 24" width="20" height="20">
              <path class="arrow-path" d="M 6 18 L 18 6 M 10 6 L 18 6 L 18 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path>
            </svg>
          </div>
          <div class="featured-card-content">
            <p class="feat-meta mono-meta">01 · 2026 · PRODUCTION APPLICATION · NODE.JS · REAL-TIME</p>
            <h2 class="feat-title">AROGYA-FLOW</h2>
            <p class="feat-subtitle">Real-time blood bank coordination platform matching critical hospital requests with active donor networks through structured backend workflows.</p>
            <span class="feat-launch-cue mono-meta" aria-hidden="true">OPEN APPLICATION ↗</span>
          </div>
        </article>

        <article class="featured-card" id="feat-2" role="article" aria-label="Project: Project Darkyn" onclick="window.open('https://projectdarkyn.ai.studio', '_blank');">
          <img
            src="assets/images/project-darkyn-featured.jpg"
            alt="Project Darkyn — tactical defense deck and cybersecurity intelligence suite"
            loading="lazy"
          >
          <div class="featured-scrim"></div>
          <div class="feat-arrow" aria-hidden="true">
            <svg class="morph-arrow-svg" viewBox="0 0 24 24" width="20" height="20">
              <path class="arrow-path" d="M 6 18 L 18 6 M 10 6 L 18 6 L 18 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path>
            </svg>
          </div>
          <div class="featured-card-content">
            <p class="feat-meta mono-meta">02 · 2026 · SECURITY TELEMETRY · REACT</p>
            <h2 class="feat-title">PROJECTDARKYN</h2>
            <p class="feat-subtitle">Cybersecurity command interface engineered for structured network diagnostics, defensive telemetry, and node status inspection.</p>
            <span class="feat-launch-cue mono-meta" aria-hidden="true">OPEN APPLICATION ↗</span>
          </div>
        </article>

        <article class="featured-card" id="feat-3" role="article" aria-label="Project: DSALY" onclick="window.open('https://dsaly.netlify.app/', '_blank');">
          <img
            src="assets/images/dsaly-featured.jpg"
            alt="DSALY — Interactive LeetCode Replica and DSA Practice Platform"
            loading="lazy"
          >
          <div class="featured-scrim"></div>
          <div class="feat-arrow" aria-hidden="true">
            <svg class="morph-arrow-svg" viewBox="0 0 24 24" width="20" height="20">
              <path class="arrow-path" d="M 6 18 L 18 6 M 10 6 L 18 6 L 18 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path>
            </svg>
          </div>
          <div class="featured-card-content">
            <p class="feat-meta mono-meta">03 · 2026 · ALGORITHMS · CODE EXECUTION PLATFORM</p>
            <h2 class="feat-title">DSALY</h2>
            <p class="feat-subtitle">LeetCode-style Data Structures and Algorithms practice platform featuring curated problem tracks, automated test execution, and streak tracking.</p>
            <span class="feat-launch-cue mono-meta" aria-hidden="true">LAUNCH PLATFORM ↗</span>
          </div>
        </article>

        <article class="featured-card bento-wide" id="feat-4" role="article" aria-label="Project: INDIATWIN Climate Digital Twin" onclick="window.open('https://remix-india-climate-digital-twin-422592704561.asia-east1.run.app', '_blank');">
          <img
            src="assets/images/india-climate-featured.jpg"
            alt="INDIATWIN — India Climate Digital Twin hackathon prototype"
            loading="lazy"
          >
          <div class="featured-scrim"></div>
          <div class="feat-arrow" aria-hidden="true">
            <svg class="morph-arrow-svg" viewBox="0 0 24 24" width="20" height="20">
              <path class="arrow-path" d="M 6 18 L 18 6 M 10 6 L 18 6 L 18 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path>
            </svg>
          </div>
          <div class="featured-card-content">
            <p class="feat-meta mono-meta">04 · 2026 · ISRO BHARATIYA ANTARIKSH HACKATHON · TEAM 404-NOT FOUND</p>
            <h2 class="feat-title">INDIATWIN · CLIMATE DIGITAL TWIN</h2>
            <p class="feat-subtitle">Hackathon prototype built for the ISRO Bharatiya Antariksh Hackathon 2026 exploring satellite telemetry and subcontinent atmospheric modeling.</p>
            <span class="feat-launch-cue mono-meta" aria-hidden="true">OPEN PROTOTYPE ↗</span>
          </div>
        </article>

      </div>

      <!-- Complete Filterable Project Index -->
      <div class="index-toolbar">
        <span class="mono-meta section-index-label">COMPLETE PROJECT ARCHIVE</span>
        <div class="filter-row" role="group" aria-label="Project filters">
          <button class="filter-btn active" data-filter="all"       id="filter-all">All</button>
          <button class="filter-btn"        data-filter="fullstack" id="filter-fullstack">Full-Stack</button>
          <button class="filter-btn"        data-filter="backend"   id="filter-backend">Backend &amp; API</button>
          <button class="filter-btn"        data-filter="hackathon" id="filter-hackathon">Hackathon</button>
          <button class="filter-btn"        data-filter="ai"        id="filter-ai">Machine Learning &amp; AI</button>
        </div>
      </div>

      <div class="project-list" id="project-list">

        <article class="project-item" data-cat="fullstack backend" id="proj-1" onclick="window.open('https://arogyaflow.ai.studio', '_blank');">
          <span class="proj-num mono-meta">01</span>
          <div class="proj-main">
            <h2 class="proj-name">AROGYA-FLOW</h2>
            <p class="proj-cat mono-meta">Production Application · Health-Tech · Node.js &amp; RESTful APIs</p>
            <p class="proj-desc">Full-stack blood bank coordination system matching hospital demand with available donors through real-time backend state and inventory endpoints.</p>
          </div>
          <div class="proj-right">
            <span class="proj-meta-inline mono-meta">Node.js · Real-Time · Full-Stack</span>
            <span class="proj-arrow">
              <svg class="morph-arrow-svg" viewBox="0 0 24 24" width="22" height="22">
                <path class="arrow-path" d="M 6 18 L 18 6 M 10 6 L 18 6 L 18 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path>
              </svg>
            </span>
          </div>
        </article>

        <article class="project-item" data-cat="fullstack" id="proj-2" onclick="window.open('https://projectdarkyn.ai.studio', '_blank');">
          <span class="proj-num mono-meta">02</span>
          <div class="proj-main">
            <h2 class="proj-name">PROJECTDARKYN</h2>
            <p class="proj-cat mono-meta">Production Application · Cybersecurity · React</p>
            <p class="proj-desc">Terminal-inspired cybersecurity intelligence interface structured around modular command workflows and live defensive telemetry inspection.</p>
          </div>
          <div class="proj-right">
            <span class="proj-meta-inline mono-meta">Cybersecurity · Telemetry · React</span>
            <span class="proj-arrow">
              <svg class="morph-arrow-svg" viewBox="0 0 24 24" width="22" height="22">
                <path class="arrow-path" d="M 6 18 L 18 6 M 10 6 L 18 6 L 18 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path>
              </svg>
            </span>
          </div>
        </article>

        <article class="project-item" data-cat="fullstack backend" id="proj-4" onclick="window.open('https://dsaly.netlify.app/', '_blank');">
          <span class="proj-num mono-meta">03</span>
          <div class="proj-main">
            <h2 class="proj-name">DSALY</h2>
            <p class="proj-cat mono-meta">Production Platform · Data Structures &amp; Code Execution · React</p>
            <p class="proj-desc">Interactive LeetCode-inspired algorithm practice platform featuring topic-wise problem sets, automated test-case validation, and daily streak analytics.</p>
          </div>
          <div class="proj-right">
            <span class="proj-meta-inline mono-meta">Algorithms · Test Runner · React</span>
            <span class="proj-arrow">
              <svg class="morph-arrow-svg" viewBox="0 0 24 24" width="22" height="22">
                <path class="arrow-path" d="M 6 18 L 18 6 M 10 6 L 18 6 L 18 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path>
              </svg>
            </span>
          </div>
        </article>

        <article class="project-item" data-cat="hackathon ai" id="proj-7" onclick="window.open('https://remix-india-climate-digital-twin-422592704561.asia-east1.run.app', '_blank');">
          <span class="proj-num mono-meta">04</span>
          <div class="proj-main">
            <h2 class="proj-name">INDIATWIN · CLIMATE DIGITAL TWIN</h2>
            <p class="proj-cat mono-meta">Hackathon Prototype · ISRO Bharatiya Antariksh Hackathon 2026</p>
            <p class="proj-desc">Climate digital twin prototype engineered alongside Team 404-NOT FOUND to process satellite observations and atmospheric trends across India.</p>
          </div>
          <div class="proj-right">
            <span class="proj-meta-inline mono-meta">ISRO Hackathon · Team 404-NOT FOUND</span>
            <span class="proj-arrow">
              <svg class="morph-arrow-svg" viewBox="0 0 24 24" width="22" height="22">
                <path class="arrow-path" d="M 6 18 L 18 6 M 10 6 L 18 6 L 18 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path>
              </svg>
            </span>
          </div>
        </article>

        <article class="project-item" data-cat="hackathon fullstack ai" id="proj-3" onclick="window.open('https://safeyatra.ai.studio/', '_blank');">
          <span class="proj-num mono-meta">05</span>
          <div class="proj-main">
            <h2 class="proj-name">SAFEYATRA</h2>
            <p class="proj-cat mono-meta">Hackathon Prototype · Smart India Hackathon 2026 (4th of 68 Teams)</p>
            <p class="proj-desc">Smart tourism and travel safety prototype combining verified route advisories, regional alerts, and emergency SOS workflows for Smart India Hackathon 2026.</p>
          </div>
          <div class="proj-right">
            <span class="proj-meta-inline mono-meta">Smart India Hackathon · Prototype</span>
            <span class="proj-arrow">
              <svg class="morph-arrow-svg" viewBox="0 0 24 24" width="22" height="22">
                <path class="arrow-path" d="M 6 18 L 18 6 M 10 6 L 18 6 L 18 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path>
              </svg>
            </span>
          </div>
        </article>

        <article class="project-item" data-cat="ai" id="proj-6" onclick="window.open('https://krishnasaruniverse.netlify.app/', '_blank');">
          <span class="proj-num mono-meta">06</span>
          <div class="proj-main">
            <h2 class="proj-name">KRISHNA AI UNIVERSE</h2>
            <p class="proj-cat mono-meta">Computer Vision Prototype · MediaPipe &amp; Web Audio</p>
            <p class="proj-desc">Browser-based spatial tracking experiment detecting real-time hand landmarks with MediaPipe to drive interactive particle systems and reactive audio.</p>
          </div>
          <div class="proj-right">
            <span class="proj-meta-inline mono-meta">MediaPipe · Computer Vision</span>
            <span class="proj-arrow">
              <svg class="morph-arrow-svg" viewBox="0 0 24 24" width="22" height="22">
                <path class="arrow-path" d="M 6 18 L 18 6 M 10 6 L 18 6 L 18 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path>
              </svg>
            </span>
          </div>
        </article>

        <article class="project-item" data-cat="fullstack backend ai" id="proj-5" onclick="window.open('https://housepricepredictor-183255905777.asia-south1.run.app/', '_blank');">
          <span class="proj-num mono-meta">07</span>
          <div class="proj-main">
            <h2 class="proj-name">HOUSE PRICE PREDICTOR</h2>
            <p class="proj-cat mono-meta">Machine Learning Application · Python Backend API &amp; React</p>
            <p class="proj-desc">Data-driven housing valuation application pairing a Python regression prediction API with a responsive React estimator frontend.</p>
          </div>
          <div class="proj-right">
            <span class="proj-meta-inline mono-meta">Python API · Regression · React</span>
            <span class="proj-arrow">
              <svg class="morph-arrow-svg" viewBox="0 0 24 24" width="22" height="22">
                <path class="arrow-path" d="M 6 18 L 18 6 M 10 6 L 18 6 L 18 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path>
              </svg>
            </span>
          </div>
        </article>

      </div>
    </section>

    <!-- Light Alabaster Chapter: Engineering Roadmap + Hackathons & Milestones -->
    <section class="expertise-light-section editorial-light" id="expertise-section" aria-label="Engineering Capabilities and Hackathons">
      <div class="expertise-inner">
        <div class="expertise-header">
          <div>
            <span class="mono-meta obsidian-eyebrow">CAPABILITIES &amp; ENGINEERING ROADMAP</span>
            <h2 class="expertise-headline">Backend <span class="serif-italic">Systems,</span><br>Cloud Direction</h2>
          </div>
          <blockquote class="expertise-quote">
            “Learn by building — strong engineering <span class="serif-italic">fundamentals</span> behind every practical application.”
          </blockquote>
        </div>

        <div class="expertise-accordion" id="expertise-accordion">
          <div class="expertise-row active" data-index="0">
            <button type="button" class="expertise-trigger" aria-expanded="true">
              <span class="exp-num mono-meta">01 ——</span>
              <span class="exp-title">Backend &amp; RESTful API Engineering</span>
              <span class="exp-toggle-icon" aria-hidden="true">+</span>
            </button>
            <div class="expertise-panel">
              <div class="expertise-panel-grid">
                <p class="exp-desc">Designing structured Node.js and Express.js services with clean routing, request validation, authentication flows, and dependable server-side state logic.</p>
                <div class="exp-deliverables mono-meta">Node.js · Express.js · RESTful APIs · Server Architecture</div>
              </div>
            </div>
          </div>

          <div class="expertise-row" data-index="1">
            <button type="button" class="expertise-trigger" aria-expanded="false">
              <span class="exp-num mono-meta">02 ——</span>
              <span class="exp-title">Full-Stack MERN &amp; Database Architecture</span>
              <span class="exp-toggle-icon" aria-hidden="true">+</span>
            </button>
            <div class="expertise-panel">
              <div class="expertise-panel-grid">
                <p class="exp-desc">Developing end-to-end applications connecting JavaScript and React.js interfaces directly to structured MongoDB and PostgreSQL schemas.</p>
                <div class="exp-deliverables mono-meta">JavaScript · React.js · MongoDB · PostgreSQL</div>
              </div>
            </div>
          </div>

          <div class="expertise-row" data-index="2">
            <button type="button" class="expertise-trigger" aria-expanded="false">
              <span class="exp-num mono-meta">03 ——</span>
              <span class="exp-title">Actively Learning: Java &amp; Spring Boot</span>
              <span class="exp-toggle-icon" aria-hidden="true">+</span>
            </button>
            <div class="expertise-panel">
              <div class="expertise-panel-grid">
                <p class="exp-desc">Deepening backend engineering rigor with Java object-oriented design, Spring Boot service layers, and maintainable enterprise API structure.</p>
                <div class="exp-deliverables mono-meta">Currently Learning · Java · Spring Boot · Layered Architecture</div>
              </div>
            </div>
          </div>

          <div class="expertise-row" data-index="3">
            <button type="button" class="expertise-trigger" aria-expanded="false">
              <span class="exp-num mono-meta">04 ——</span>
              <span class="exp-title">Actively Learning: Cloud, Linux &amp; Docker</span>
              <span class="exp-toggle-icon" aria-hidden="true">+</span>
            </button>
            <div class="expertise-panel">
              <div class="expertise-panel-grid">
                <p class="exp-desc">Studying cloud infrastructure fundamentals, Linux command-line administration, Docker containerization, and reproducible deployment workflows.</p>
                <div class="exp-deliverables mono-meta">Currently Learning · Cloud Engineering · Linux · Docker</div>
              </div>
            </div>
          </div>

          <div class="expertise-row" data-index="4">
            <button type="button" class="expertise-trigger" aria-expanded="false">
              <span class="exp-num mono-meta">05 ——</span>
              <span class="exp-title">Computer Science Fundamentals &amp; Community</span>
              <span class="exp-toggle-icon" aria-hidden="true">+</span>
            </button>
            <div class="expertise-panel">
              <div class="expertise-panel-grid">
                <p class="exp-desc">Practicing Data Structures and Algorithms, Database Management Systems, and Git workflows while collaborating through Computer Society of India workshops.</p>
                <div class="exp-deliverables mono-meta">Data Structures · Database Management · Object-Oriented Design · Git</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Hackathons, Achievements & Community Ledger -->
        <div class="achievements-block" id="achievements">
          <div class="achievements-header">
            <div>
              <span class="mono-meta obsidian-eyebrow">03 · HACKATHONS &amp; RECOGNITION</span>
              <h2 class="expertise-headline">Milestones <span class="serif-italic">Earned</span></h2>
            </div>
            <p class="section-aside">Verified competitive engineering results and student technical community leadership.</p>
          </div>

          <div class="achievements-grid">
            <article class="achievement-card" id="ach-sih">
              <span class="mono-meta achievement-kicker">SMART INDIA HACKATHON 2026 · INTERNAL ROUND</span>
              <h3 class="achievement-title">4th Position Among 68 Teams</h3>
              <p class="achievement-desc">
                Represented Atharva College of Engineering at the national level after securing 4th place out of 68 teams with <strong>SafeYatra</strong>, a smart travel safety prototype.
              </p>
              <div class="achievement-meta-foot">
                <span class="mono-meta">ATHARVA COLLEGE OF ENGINEERING</span>
                <span class="mono-meta">PROTOTYPE · SAFEYATRA</span>
              </div>
            </article>

            <article class="achievement-card" id="ach-tcs">
              <span class="mono-meta achievement-kicker">TCS AI HACKATHON 2026 · TATA BHARAT YUVAi</span>
              <h3 class="achievement-title">National Finalist</h3>
              <p class="achievement-desc">
                Selected among national finalists in the TCS Tata Bharat YUVAi Hackathon 2026 for architecting and presenting practical AI-assisted application workflows.
              </p>
              <div class="achievement-meta-foot">
                <span class="mono-meta">TATA CONSULTANCY SERVICES</span>
                <span class="mono-meta">AI HACKATHON · 2026</span>
              </div>
            </article>

            <article class="achievement-card" id="ach-isro">
              <span class="mono-meta achievement-kicker">ISRO BHARATIYA ANTARIKSH HACKATHON 2026</span>
              <h3 class="achievement-title">INDIATWIN · Team 404-NOT FOUND</h3>
              <p class="achievement-desc">
                Engineered the <strong>INDIATWIN</strong> climate digital twin prototype alongside Team 404-NOT FOUND, exploring satellite observation and atmospheric analysis concepts.
              </p>
              <div class="achievement-meta-foot">
                <span class="mono-meta">TEAM 404-NOT FOUND</span>
                <span class="mono-meta">PROTOTYPE · INDIATWIN</span>
              </div>
            </article>

            <article class="achievement-card" id="ach-csi">
              <span class="mono-meta achievement-kicker">COMPUTER SOCIETY OF INDIA (CSI) · ATHARVA CHAPTER</span>
              <h3 class="achievement-title">Technical Member (Since June 2026)</h3>
              <p class="achievement-desc">
                Contributing to the Computer Society of India chapter at Atharva College of Engineering through workshops covering Git, web development, React Native, and Data Structures.
              </p>
              <div class="achievement-meta-foot">
                <span class="mono-meta">ATHARVA COLLEGE · MUMBAI</span>
                <span class="mono-meta">SINCE JUNE 2026</span>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  </div>

  <!-- ── 4. Blog / Writing Section (Obsidian Dark Broadsheet) ── -->
  <div id="blog-section" class="page-shell scroll-section obsidian-band">
    <span id="blog" style="position: absolute; top: 0; left: 0; pointer-events: none; opacity: 0;"></span>
    <span id="thoughts" style="position: absolute; top: 0; left: 0; pointer-events: none; opacity: 0;"></span>

    <section class="page-hero editorial-hero dark-hero" aria-label="Blog heading">
      <div class="editorial-topbar">
        <span class="page-label mono-meta">04 · TECHNICAL WRITING</span>
        <span class="mono-meta">PUBLISHED ON MEDIUM</span>
      </div>
      <h1 class="page-title display-headline">
        ESSAYS &amp;<br>
        <span class="serif-italic">Writing</span>
      </h1>
      <p class="hero-subline">
        Long-form essays exploring computation history, systems <span class="serif-italic">thinking,</span> and technology.
      </p>
    </section>

    <section class="section dark-section" aria-label="Blog posts list">
      <div class="blog-grid">

        <article class="blog-card" id="blog-1" onclick="window.open('https://medium.com/@jhak99797/from-senet-to-starcraft-how-ancient-games-shaped-professional-pc-gaming-8f85da6757fe?sharedUserId=jhak99797', '_blank');">
          <div class="blog-card-top">
            <div class="blog-meta-line mono-meta">01 · LUDOLOGY · ESPORTS · 6 MIN READ</div>
            <h3 class="blog-title">From Senet to StarCraft: How Ancient Games Shaped Professional PC Gaming</h3>
            <p class="blog-excerpt">Tracing how ancient board games informed the strategic frameworks, cognitive loops, and design mechanics of modern competitive PC gaming.</p>
          </div>
          <div class="blog-card-footer">
            <span class="mono-meta">FEBRUARY 2026</span>
            <span class="blog-arrow">
              <svg class="morph-arrow-svg" viewBox="0 0 24 24" width="22" height="22">
                <path class="arrow-path" d="M 6 18 L 18 6 M 10 6 L 18 6 L 18 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path>
              </svg>
            </span>
          </div>
        </article>

        <article class="blog-card" id="blog-2" onclick="window.open('https://medium.com/@jhak99797/from-vedas-to-virtual-reality-how-ancient-indian-knowledge-shaped-modern-technology-but-was-1990e2b31005?sharedUserId=jhak99797', '_blank');">
          <div class="blog-card-top">
            <div class="blog-meta-line mono-meta">02 · PHILOSOPHY · COMPUTATION · 8 MIN READ</div>
            <h3 class="blog-title">From Vedas to VR: Ancient Indian Knowledge &amp; Modern Tech</h3>
            <p class="blog-excerpt">Investigating the deep mathematical foundations of Vedic knowledge and its unrecognized contributions to binary logic, linguistics, and computing.</p>
          </div>
          <div class="blog-card-footer">
            <span class="mono-meta">MARCH 2026</span>
            <span class="blog-arrow">
              <svg class="morph-arrow-svg" viewBox="0 0 24 24" width="22" height="22">
                <path class="arrow-path" d="M 6 18 L 18 6 M 10 6 L 18 6 L 18 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path>
              </svg>
            </span>
          </div>
        </article>

        <article class="blog-card" id="blog-3" onclick="window.open('https://medium.com/@jhak99797/blood-at-bronkhorstspruit-the-15-minute-massacre-that-shattered-the-british-empire-e4e8d43a86ab?sharedUserId=jhak99797', '_blank');">
          <div class="blog-card-top">
            <div class="blog-meta-line mono-meta">03 · HISTORY · EMPIRE · 7 MIN READ</div>
            <h3 class="blog-title">Blood at Bronkhorstspruit: The 15-Minute Massacre</h3>
            <p class="blog-excerpt">A military history analysis of the 1880 engagement that triggered the First Boer War, disrupting imperial dominance in a matter of minutes.</p>
          </div>
          <div class="blog-card-footer">
            <span class="mono-meta">APRIL 2026</span>
            <span class="blog-arrow">
              <svg class="morph-arrow-svg" viewBox="0 0 24 24" width="22" height="22">
                <path class="arrow-path" d="M 6 18 L 18 6 M 10 6 L 18 6 L 18 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path>
              </svg>
            </span>
          </div>
        </article>

      </div>

      <div class="center-cta-row">
        <a href="https://medium.com/@jhak99797" target="_blank" rel="noopener" class="cta-btn" id="blog-view-all">
          <span>VIEW ALL POSTS ON MEDIUM</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
      </div>
    </section>
  </div>

  <!-- ── 5. Light Alabaster Contact Atelier ── -->
  <div id="contact" class="page-shell scroll-section editorial-light">
    <section class="page-hero editorial-hero contact-atelier-hero" aria-label="Contact heading">
      <div class="editorial-topbar">
        <span class="page-label mono-meta">05 · DIRECT CONTACT</span>
        <span class="mono-meta tabular-num live-status-wrap"><span class="live-beacon-dot" aria-hidden="true"></span>MUMBAI, INDIA · <span id="footer-ist-clock">--:--:-- IST</span> · RESPONSE WITHIN 24 HOURS</span>
      </div>

      <div class="contact-hero-split">
        <h1 class="page-title display-headline contact-headline">
          START A<br>
          <span class="serif-italic">Conversation</span>
        </h1>
        <p class="contact-hero-lead">
          Available for software engineering internships, backend and full-stack freelance development, and technical collaborations.
        </p>
      </div>
    </section>

    <!-- Architectural Split Studio Grid -->
    <section class="section contact-studio-section" aria-label="Contact workspace">
      <div class="contact-atelier-grid">

        <!-- Left Rail: Direct Mail, Scope Preset, Social Index -->
        <div class="contact-rail">
          <div class="contact-rail-block">
            <span class="mono-meta contact-kicker">05.1 · DIRECT MAIL</span>
            <div class="contact-email-stage">
              <a href="mailto:ikrishnajha21@gmail.com" class="contact-big-email" id="contact-email-link">
                <span>ikrishnajha21</span><span class="email-domain">@gmail.com</span>
              </a>
              <button class="copy-btn" id="copy-email-btn" aria-label="Copy email address" type="button">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                </svg>
                <span>COPY ADDRESS</span>
              </button>
            </div>
          </div>

          <div class="contact-rail-block">
            <span class="mono-meta contact-kicker">05.2 · SELECT ENQUIRY TOPIC</span>
            <div class="scope-selector" role="group" aria-label="Enquiry topic presets">
              <button type="button" class="scope-btn active" data-topic="Backend & API Architecture">Backend &amp; API Architecture</button>
              <button type="button" class="scope-btn" data-topic="Full-Stack Web Application">Full-Stack Web Application</button>
              <button type="button" class="scope-btn" data-topic="Freelance Engineering">Freelance Engineering</button>
              <button type="button" class="scope-btn" data-topic="Software Engineering Internship">Engineering Internship</button>
            </div>
          </div>

          <div class="contact-rail-block contact-social-block">
            <span class="mono-meta contact-kicker">05.3 · DIGITAL CHANNELS</span>
            <div class="social-list">
              <a href="https://github.com/ikrishnajha21" target="_blank" rel="noopener noreferrer" class="social-item" id="side-github">
                <span class="social-item-name">GitHub</span>
                <span class="social-item-right">
                  <span class="mono-meta social-handle">@ikrishnajha21</span>
                  <svg class="morph-arrow-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path class="arrow-path" d="M 6 18 L 18 6 M 10 6 L 18 6 L 18 14"/></svg>
                </span>
              </a>
              <a href="https://www.linkedin.com/in/krishna-jha-59b969303/" target="_blank" rel="noopener noreferrer" class="social-item" id="side-linkedin">
                <span class="social-item-name">LinkedIn</span>
                <span class="social-item-right">
                  <span class="mono-meta social-handle">Krishna Jha</span>
                  <svg class="morph-arrow-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path class="arrow-path" d="M 6 18 L 18 6 M 10 6 L 18 6 L 18 14"/></svg>
                </span>
              </a>
              <a href="https://leetcode.com/u/krishna217/" target="_blank" rel="noopener noreferrer" class="social-item" id="side-leetcode">
                <span class="social-item-name">LeetCode</span>
                <span class="social-item-right">
                  <span class="mono-meta social-handle">@krishna217</span>
                  <svg class="morph-arrow-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path class="arrow-path" d="M 6 18 L 18 6 M 10 6 L 18 6 L 18 14"/></svg>
                </span>
              </a>
              <a href="https://medium.com/@jhak99797" target="_blank" rel="noopener noreferrer" class="social-item" id="side-medium">
                <span class="social-item-name">Medium</span>
                <span class="social-item-right">
                  <span class="mono-meta social-handle">@jhak99797</span>
                  <svg class="morph-arrow-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path class="arrow-path" d="M 6 18 L 18 6 M 10 6 L 18 6 L 18 14"/></svg>
                </span>
              </a>
            </div>
          </div>
        </div>

        <!-- Right Surface: Interactive Brief Composer -->
        <div class="contact-composer-card">
          <div class="composer-header">
            <span class="mono-meta">CONTACT INQUIRY</span>
            <span class="mono-meta">DIRECT INBOX DELIVERY</span>
          </div>

          <form class="contact-form" id="contact-form" novalidate>
            <div class="composer-row-2">
              <div class="field-group">
                <label class="field-label mono-meta" for="field-name">01 · Your Full Name</label>
                <input class="field-input" type="text" id="field-name" name="name" placeholder="Your full name" autocomplete="name" required>
                <div class="field-tracer"></div>
              </div>

              <div class="field-group">
                <label class="field-label mono-meta" for="field-email">02 · Email Address</label>
                <input class="field-input" type="email" id="field-email" name="email" placeholder="name@domain.com" autocomplete="email" required>
                <div class="field-tracer"></div>
              </div>
            </div>

            <div class="field-group">
              <label class="field-label mono-meta" for="field-subject">03 · Subject or Opportunity</label>
              <input class="field-input" type="text" id="field-subject" name="subject" value="Backend &amp; API Architecture" placeholder="Backend project / Software engineering internship">
              <div class="field-tracer"></div>
            </div>

            <div class="field-group">
              <div class="field-label-row">
                <label class="field-label mono-meta" for="field-message">04 · Message</label>
                <span class="mono-meta tabular-num" id="message-char-count">0 / 1000</span>
              </div>
              <textarea class="field-textarea" id="field-message" name="message" maxlength="1000" placeholder="Share your project scope, technical stack, or role details..." required></textarea>
              <div class="field-tracer"></div>
            </div>

            <div class="composer-submit-row">
              <button type="submit" class="submit-btn" id="form-submit-btn">
                <span>SEND MESSAGE</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
              <span class="mono-meta composer-hint">Direct email: ikrishnajha21@gmail.com</span>
            </div>

            <p class="form-status" id="form-status" role="status" aria-live="polite" aria-atomic="true"></p>
          </form>

          <div class="composer-sent-panel" id="composer-sent-panel" role="status" aria-live="polite" hidden>
            <div class="mono-meta accent-red">TRANSMISSION RECEIVED</div>
            <h3 class="sent-title">Thanks for reaching out.</h3>
            <p class="sent-desc">Thank you for reaching out! Your message has been sent successfully. I'll get back to you soon.</p>
            <button type="button" class="editorial-btn-outline" id="send-another-btn">SEND ANOTHER NOTE</button>
          </div>
        </div>

      </div>
    </section>
  </div>

  <!-- ── 6. Monumental Obsidian Architectural Footer ── -->
  <footer class="site-footer obsidian-band" id="site-foot">
      <!-- Velocity Marquee Transition Ribbon -->
      <div class="footer-marquee-band" aria-hidden="true">
        <div class="footer-marquee-track">
          <div class="footer-marquee-item">BACKEND <span class="serif-italic">Engineering</span> · PRACTICAL FULL-STACK BUILDS · GROWING INTO <span class="serif-italic">Cloud</span> SYSTEMS · &nbsp;</div>
          <div class="footer-marquee-item">BACKEND <span class="serif-italic">Engineering</span> · PRACTICAL FULL-STACK BUILDS · GROWING INTO <span class="serif-italic">Cloud</span> SYSTEMS · &nbsp;</div>
        </div>
      </div>

      <div class="site-footer-inner">
        <!-- 3-Column Editorial Colophon & Directory -->
        <div class="footer-architecture-grid">
          <div class="footer-arch-col footer-manifesto-col" id="foot-detail-1">
            <span class="mono-meta footer-kicker">01 · SIGNATURE &amp; ETHOS</span>
            <p class="footer-ethos-quote">
              Focused on <span class="serif-italic">backend</span> logic, practical applications &amp; steady growth toward <span class="serif-italic">cloud engineering.</span>
            </p>
            <div class="footer-edition-meta">
              <span class="mono-meta">Mumbai, India · University of Mumbai (2025–2029)</span>
              <a href="mailto:ikrishnajha21@gmail.com" class="footer-inline-mail">ikrishnajha21@gmail.com</a>
            </div>
          </div>

          <div class="footer-arch-col" id="foot-detail-2">
            <span class="mono-meta footer-kicker">02 · SITEMAP INDEX</span>
            <nav class="footer-dir-list" aria-label="Footer navigation">
              <a href="#hero-section" class="footer-dir-link"><span class="mono-meta">01</span><span>Home &amp; Reveal</span></a>
              <a href="#about" class="footer-dir-link"><span class="mono-meta">02</span><span>About &amp; Stack</span></a>
              <a href="#projects" class="footer-dir-link"><span class="mono-meta">03</span><span>Builds &amp; Prototypes</span></a>
              <a href="#achievements" class="footer-dir-link"><span class="mono-meta">04</span><span>Hackathons &amp; CSI</span></a>
              <a href="#blog-section" class="footer-dir-link"><span class="mono-meta">05</span><span>Writing on Medium</span></a>
              <a href="#contact" class="footer-dir-link"><span class="mono-meta">06</span><span>Start a Conversation</span></a>
            </nav>
          </div>

          <div class="footer-arch-col" id="foot-detail-3">
            <span class="mono-meta footer-kicker">03 · PROFILES &amp; BUILDS</span>
            <div class="footer-dir-list">
              <a href="https://github.com/ikrishnajha21" target="_blank" rel="noopener noreferrer" class="footer-dir-link">
                <span>GitHub · @ikrishnajha21</span>
                <svg class="morph-arrow-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path class="arrow-path" d="M 6 18 L 18 6 M 10 6 L 18 6 L 18 14"/></svg>
              </a>
              <a href="https://www.linkedin.com/in/krishna-jha-59b969303/" target="_blank" rel="noopener noreferrer" class="footer-dir-link">
                <span>LinkedIn · Krishna Jha</span>
                <svg class="morph-arrow-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path class="arrow-path" d="M 6 18 L 18 6 M 10 6 L 18 6 L 18 14"/></svg>
              </a>
              <a href="https://leetcode.com/u/krishna217/" target="_blank" rel="noopener noreferrer" class="footer-dir-link">
                <span>LeetCode · @krishna217</span>
                <svg class="morph-arrow-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path class="arrow-path" d="M 6 18 L 18 6 M 10 6 L 18 6 L 18 14"/></svg>
              </a>
              <a href="https://dsaly.netlify.app/" target="_blank" rel="noopener noreferrer" class="footer-dir-link">
                <span>DSALY · Live Platform</span>
                <svg class="morph-arrow-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path class="arrow-path" d="M 6 18 L 18 6 M 10 6 L 18 6 L 18 14"/></svg>
              </a>
              <a href="https://medium.com/@jhak99797" target="_blank" rel="noopener noreferrer" class="footer-dir-link">
                <span>Medium · Essays</span>
                <svg class="morph-arrow-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path class="arrow-path" d="M 6 18 L 18 6 M 10 6 L 18 6 L 18 14"/></svg>
              </a>
            </div>
          </div>
        </div>

        <!-- Monumental Interactive Piano-Wave & Spotlight Logotype Stage -->
        <div class="interactive-logotype-container" id="foot-logo-container">
          <div class="footer-stage-topbar">
            <span class="mono-meta">INTERACTIVE MONOGRAM · HOVER OR CLICK LETTERS</span>
            <span class="mono-meta footer-stage-accent">KRISHNA JHA · ENGINEERING PORTFOLIO 2026</span>
          </div>
          <div class="interactive-logotype-wrapper" id="footer-interactive-logo">
            <div class="footer-spotlight-glow" aria-hidden="true"></div>
            <svg class="big-logotype-svg" viewBox="0 0 1410 310" fill="none" xmlns="http://www.w3.org/2000/svg" id="foot-logo-svg" role="img" aria-label="Krishna interactive logotype">
              <line x1="150" y1="265" x2="1260" y2="265" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
              <g class="footer-logo-letters">
                <text class="logo-letter letter-k" x="285" y="57%" text-anchor="middle" dominant-baseline="middle" font-family="var(--font-display)" font-weight="800" font-size="228">K</text>
                <text class="logo-letter letter-r" x="425" y="57%" text-anchor="middle" dominant-baseline="middle" font-family="var(--font-display)" font-weight="800" font-size="228">R</text>
                <text class="logo-letter letter-i" x="565" y="57%" text-anchor="middle" dominant-baseline="middle" font-family="var(--font-display)" font-weight="800" font-size="228">I</text>
                <text class="logo-letter letter-s" x="705" y="57%" text-anchor="middle" dominant-baseline="middle" font-family="var(--font-display)" font-weight="800" font-size="228">S</text>
                <text class="logo-letter letter-h" x="845" y="57%" text-anchor="middle" dominant-baseline="middle" font-family="var(--font-display)" font-weight="800" font-size="228">H</text>
                <text class="logo-letter letter-n" x="985" y="57%" text-anchor="middle" dominant-baseline="middle" font-family="var(--font-display)" font-weight="800" font-size="228">N</text>
                <text class="logo-letter letter-a" x="1125" y="57%" text-anchor="middle" dominant-baseline="middle" font-family="var(--font-display)" font-weight="800" font-size="228">A</text>
              </g>
            </svg>
          </div>
        </div>

        <div class="footer-bottom-bar">
          <div class="footer-legal-group">
            <span class="mono-meta">© 2026 KRISHNA JHA · ALL RIGHTS RESERVED</span>
            <span class="mono-meta footer-stack-line">Node.js · Express.js · MongoDB · PostgreSQL · Learning Java, Spring Boot &amp; Cloud</span>
          </div>

          <!-- Dual-Ring Orbital Back-to-Top Flywheel -->
          <button type="button" class="footer-spinner-wrap" id="foot-spinner-container" onclick="if(window.lenis) window.lenis.scrollTo(0); else window.scrollTo({top: 0, behavior: 'smooth'});" aria-label="Scroll back to top" title="Scroll to top">
            <div class="spinning-text-container" id="footer-circular-text">
              <svg viewBox="0 0 120 120" style="display: block; width: 100%; height: 100%;">
                <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(239, 53, 60, 0.25)" stroke-width="1" stroke-dasharray="3 5"/>
                <path id="circlePath" d="M 60, 60 m -41, 0 a 41,41 0 1,1 82,0 a 41,41 0 1,1 -82,0" fill="none"/>
                <text font-family="var(--font-mono)" font-size="7.1" font-weight="500" fill="rgba(245,245,243,0.72)" letter-spacing="1.4">
                  <textPath href="#circlePath">BACK TO TOP · KRISHNA JHA · BACK TO TOP · KRISHNA JHA · </textPath>
                </text>
              </svg>
            </div>
            <span class="spinner-inner-ring" aria-hidden="true"></span>
            <span class="spinner-center-arrow" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ef353c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 19V5M5 12l7-7 7 7"/>
              </svg>
            </span>
          </button>

          <div class="footer-origin-group">
            <span class="mono-meta">ENGINEERED IN MUMBAI, INDIA</span>
            <span class="mono-meta footer-origin-accent">OPEN TO ENGINEERING INTERNSHIPS &amp; FREELANCE</span>
          </div>
        </div>
      </div>
    </footer>

</div>

<!-- Left Architectural Sideline Telemetry Spine (Post-Hero Only) -->
<aside class="side-telemetry-rail" id="side-telemetry-rail" aria-hidden="true">
  <span class="telemetry-chapter-label" id="telemetry-chapter-label">01 / PROFILE</span>
  <div class="telemetry-spine-track">
    <div class="telemetry-spine-fill" id="telemetry-spine-fill"></div>
    <div class="telemetry-spine-needle" id="telemetry-spine-needle"></div>
  </div>
  <span class="telemetry-pct-readout" id="telemetry-pct-readout">000%</span>
</aside>

<!-- Sticky Side Progress Navigation -->
<nav class="side-progress-nav" id="side-progress-nav" aria-label="Progress navigation">
  <a href="#hero-section" class="side-nav-dot-wrap active" data-section="01" aria-label="Go to Hero section">
    <span class="side-nav-num">01</span>
    <span class="side-nav-dot"></span>
    <span class="side-nav-label">Home</span>
  </a>
  <a href="#about" class="side-nav-dot-wrap" data-section="02" aria-label="Go to About section">
    <span class="side-nav-num">02</span>
    <span class="side-nav-dot"></span>
    <span class="side-nav-label">About</span>
  </a>
  <a href="#projects" class="side-nav-dot-wrap" data-section="03" aria-label="Go to Builds section">
    <span class="side-nav-num">03</span>
    <span class="side-nav-dot"></span>
    <span class="side-nav-label">Builds</span>
  </a>
  <a href="#achievements" class="side-nav-dot-wrap" data-section="04" aria-label="Go to Honors section">
    <span class="side-nav-num">04</span>
    <span class="side-nav-dot"></span>
    <span class="side-nav-label">Honors</span>
  </a>
  <a href="#blog-section" class="side-nav-dot-wrap" data-section="05" aria-label="Go to Writing section">
    <span class="side-nav-num">05</span>
    <span class="side-nav-dot"></span>
    <span class="side-nav-label">Writing</span>
  </a>
  <a href="#contact" class="side-nav-dot-wrap" data-section="06" aria-label="Go to Contact section">
    <span class="side-nav-num">06</span>
    <span class="side-nav-dot"></span>
    <span class="side-nav-label">Contact</span>
  </a>
</nav>

<div class="toast-container" style="position: fixed; bottom: 24px; right: 24px; z-index: 1000; display: flex; flex-direction: column; gap: 12px; pointer-events: none;"></div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/animejs/3.2.2/anime.min.js"></script>
<script src="script.js?v=4.0"></script>

</body>
</html>`;

fs.writeFileSync('./index.html', html, 'utf8');
console.log('Done! Size:', fs.statSync('./index.html').size, 'bytes');
