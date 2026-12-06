const fs = require('fs');
const path = require('path');
const http = require('http');

console.log('--- Starting Codebase Regression & Audit Check ---');

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log('✓ PASS:', message);
    passed++;
  } else {
    console.error('✗ FAIL:', message);
    failed++;
  }
}

// 1. Check critical files
const criticalFiles = [
  'index.html',
  'build.js',
  'server.js',
  'script.js',
  'style.css',
  'metadata.json',
  'github-cache.json',
  'leetcode-cache.json',
  'about.html',
  'contact.html',
  'projects.html'
];

criticalFiles.forEach(f => {
  assert(fs.existsSync(f) && fs.statSync(f).size > 0, `File exists and non-empty: ${f}`);
});

// 2. Check JSON validity
['metadata.json', 'github-cache.json', 'leetcode-cache.json'].forEach(j => {
  try {
    const parsed = JSON.parse(fs.readFileSync(j, 'utf8'));
    assert(parsed && typeof parsed === 'object', `Valid JSON: ${j}`);
  } catch (err) {
    assert(false, `Invalid JSON in ${j}: ${err.message}`);
  }
});

// 3. Check assets
const criticalAssets = [
  'assets/images/portrait.jpg',
  'assets/images/spiderman.jpg',
  'assets/images/brand-banner.png',
  'assets/images/arogya-flow-featured.jpg',
  'assets/images/project-darkyn-featured.jpg',
  'assets/images/safeyatra-featured.jpg',
  'assets/images/dsaly-featured.jpg',
  'assets/images/house-price-featured.jpg',
  'assets/images/india-climate-featured.jpg',
  'assets/images/krishna-ar-featured.jpg'
];

criticalAssets.forEach(a => {
  assert(fs.existsSync(a) && fs.statSync(a).size > 1000, `Asset exists with healthy size: ${a}`);
});

// 4. Check no dead root files
const deletedFiles = ['herosection.html', 'media1.jpg', 'media2.jpg', 'spiderman.png'];
deletedFiles.forEach(d => {
  assert(!fs.existsSync(d), `Verified deleted: ${d}`);
});

// 5. Check built index.html structural & content guarantees
const indexHtml = fs.readFileSync('index.html', 'utf8');
assert(indexHtml.includes('id="hero-section"') && indexHtml.includes('https://portfoliokkkk.framer.website/'), 'Hero section and Framer iframe preserved');
assert(!indexHtml.toLowerCase().includes('chopra'), 'Zero Chopra Case references remain in index.html');
assert(!indexHtml.includes('images.unsplash.com'), 'Zero remote Unsplash URLs remain in index.html');
assert(indexHtml.includes('https://dsaly.netlify.app/'), 'DSALY link present in index.html');

// Ensure coding stats / heatmap / days section was completely removed while navbar links remain
assert(!indexHtml.includes('id="leetcode"') && !indexHtml.includes('SUBMISSION CALENDAR GRAPH') && !indexHtml.includes('Active Days') && !indexHtml.includes('DAYS STREAK'), 'GitHub and LeetCode coding activity stats section completely removed from webpage');
assert(indexHtml.includes('id="nav-github"') && indexHtml.includes('https://github.com/ikrishnajha21'), 'GitHub link present in navbar');
assert(indexHtml.includes('id="nav-leetcode"') && indexHtml.includes('https://leetcode.com/u/krishna217/'), 'LeetCode link present in navbar');

assert(!indexHtml.includes('portrait.jpg') && !/SPECIMEN/i.test(indexHtml), 'Zero portrait image or specimen wrapper present in index.html');
assert(indexHtml.includes('id="interactive-globe"') && indexHtml.includes('class="contact-atelier-grid"'), 'Standalone drag globe and Contact Atelier grid present in index.html');

// 6. Check Spider-Man red color scheme & zero leftover green tokens
const styleCss = fs.readFileSync('style.css', 'utf8');
const scriptJs = fs.readFileSync('script.js', 'utf8');
const greenPattern = /#(c5f028|9ae6b4|38a169|276749|0d9488)\b|accent-lime/i;
assert(!greenPattern.test(indexHtml), 'Zero green/lime hex tokens in index.html');
assert(!greenPattern.test(styleCss), 'Zero green/lime hex tokens in style.css');
assert(!greenPattern.test(scriptJs), 'Zero green/lime hex tokens in script.js');
assert(styleCss.includes('--accent-red:') && styleCss.includes('#cf2229'), 'Spider-Man red CSS tokens configured in style.css');
assert(indexHtml.includes('serif-italic') && styleCss.includes('var(--accent-red-bright)'), 'Spider-Man red accents and italic styling applied');
assert(indexHtml.includes('class="footer-marquee-band"') && indexHtml.includes('class="footer-architecture-grid"') && indexHtml.includes('class="footer-spotlight-glow"'), 'Monumental architectural footer present in index.html');
assert(indexHtml.includes('class="loader-brand-footer"') && styleCss.includes('border: 50px solid var(--accent-red-bright)'), 'Spider-Man red page loader palette configured');

// 7. Check alternating Light/Dark 8-band rhythm & adjusted styles
assert(indexHtml.includes('id="about" class="page-shell scroll-section obsidian-band"'), 'About chapter uses Obsidian Dark theme');
assert(indexHtml.includes('id="philosophy-highlight-section"') && indexHtml.includes('class="scroll-headline-section editorial-light"'), 'Philosophy interlude uses Light Alabaster band');
assert(indexHtml.includes('id="projects" class="page-shell scroll-section obsidian-band"'), 'Selected Works chapter uses Dark Obsidian theme');
assert(indexHtml.includes('id="expertise-section"') && indexHtml.includes('expertise-light-section editorial-light'), 'Expertise chapter alternates back to Light Alabaster');
assert(indexHtml.includes('id="blog-section" class="page-shell scroll-section obsidian-band"'), 'Thoughts chapter alternates cleanly to Dark Obsidian theme');
assert(indexHtml.includes('id="contact" class="page-shell scroll-section editorial-light"'), 'Contact Atelier alternates cleanly to Light Alabaster theme');
assert(indexHtml.includes('<footer class="site-footer obsidian-band" id="site-foot">'), 'Monumental Footer closes on Dark Obsidian theme');
assert(styleCss.includes('.obsidian-band .blog-card') && styleCss.includes('.contact-composer-card'), 'CSS updated for Dark blog cards and Light contact atelier');
assert(scriptJs.includes("{ id: 'site-foot', dark: true }") && !scriptJs.includes('fetchLeetCodeData'), 'script.js band precedence aligned and dead activity code cleaned');
assert(scriptJs.includes('https://api.web3forms.com/submit') && scriptJs.includes('new FormData()') && !scriptJs.includes('/api/send-message'), 'Contact form posts directly to Web3Forms via FormData (GitHub Pages compatible)');

// 8. Check authentic Student/Backend/Cloud profile & Hackathon milestones
assert(indexHtml.includes('University of Mumbai (2025–2029)'), 'Education (University of Mumbai 2025-2029) present');
assert(indexHtml.includes('FREELANCE DEVELOPER') && indexHtml.includes('TECHNICAL MEMBER · COMPUTER SOCIETY OF INDIA'), 'Freelance Developer & Computer Society of India Technical Member experience present');
assert(indexHtml.includes('Java · Spring Boot') && indexHtml.includes('Actively Learning'), 'Java, Spring Boot, and Cloud clearly separated under Actively Learning');
assert(indexHtml.includes('MongoDB') && indexHtml.includes('PostgreSQL') && indexHtml.includes('RESTful APIs'), 'MERN, MongoDB, PostgreSQL, and RESTful APIs listed under current capabilities');
assert(indexHtml.includes('4th Position Among 68 Teams') && indexHtml.includes('TCS AI HACKATHON 2026') && indexHtml.includes('Team 404-NOT FOUND'), 'SIH 2026 (4th/68), TCS AI Hackathon Finalist, and ISRO Team 404-NOT FOUND milestones present');
assert(!/\bFigma\b/i.test(indexHtml) && !indexHtml.includes('3+ Years') && !indexHtml.includes('Creative Developer & Designer'), 'Removed Figma, UI/UX Designer framing, and inaccurate 3+ Years claim');

// 9. Check strict 4-second page loader, hero lag guards, polished copy, and post-hero sideline + letter animations
assert(indexHtml.includes('id="loader-progress-pct"') && styleCss.includes('loaderFill4s 4s linear forwards') && scriptJs.includes('const LOADER_DURATION_MS = 4000;'), 'Strict 4-second page loader configured across HTML, CSS, and JS');
assert(indexHtml.includes('id="side-telemetry-rail"') && styleCss.includes('.side-telemetry-rail.rail-visible') && styleCss.includes('.char-mask'), 'Post-hero left sideline telemetry spine and per-letter kinetic CSS rules configured');
assert(scriptJs.includes('initOffscreenAnimationPause') && scriptJs.includes('splitHeadingChars') && styleCss.includes('body.in-hero .custom-cursor'), 'Hero lag elimination guards and post-hero kinetic letter animations configured in script.js');
assert(!indexHtml.includes('MUMBAI, IN ') && !indexHtml.includes('LIVE APP') && !indexHtml.includes('LET&#39;S BUILD SOMETHING Practical'), 'Removed cramped abbreviations and casual phrasing from index.html');
assert(!indexHtml.includes('translate(-50%, 0)'), 'Removed conflicting horizontal translate inside scroll-hint bounce keyframe');

console.log(`\nResults: ${passed} passed, ${failed} failed.`);
if (failed > 0) {
  process.exit(1);
} else {
  console.log('All tests passed successfully!');
}
