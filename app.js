// ============================================================
// INTEGRATION CONFIG (Replace placeholders with your live keys)
// See SETUP_GUIDE.md for 2-minute setup instructions.
// ============================================================
const INTEGRATION_CONFIG = {
  supportEmail: "admin@researchsite.in",
  whatsappNumber: "918767160795", // +91 87671 60795
  upiNumber: "8767160795",

  // 1. Google Sheets (Apps Script Web App URL)
  googleSheetsUrl: "",

  // 2. Web3Forms Email Notification (https://web3forms.com - link to admin@researchsite.in)
  web3formsKey: "",

  // 3. Optional Razorpay / Payment Gateway Links
  paymentLinks: {
    "Beginner | Explore & Discover": "",
    "Intermediate | Build & Publish": "",
    "Advanced | Lead & Innovate": ""
  },

  trackFees: {
    "Beginner | Explore & Discover": "Free (₹0)",
    "Intermediate | Build & Publish": "₹199 INR",
    "Advanced | Lead & Innovate": "₹499 INR"
  }
};

// Organization SVG Logo Badges (Editorial Academic palette)
const ORG_LOGOS = {
  ICMR: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="48" height="48" rx="12" fill="#1E4439"/><path d="M24 10V38M18 16C18 13.5 30 13.5 30 18C30 22.5 18 22.5 18 27C18 31.5 30 31.5 30 34" stroke="#FAF8F4" stroke-width="2.4" stroke-linecap="round"/><circle cx="24" cy="11" r="2.5" fill="#D95D39"/></svg>`,
  METROPOLIS: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="48" height="48" rx="12" fill="#2B5B4E"/><path d="M12 33V15L24 26L36 15V33" stroke="#FAF8F4" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="13" r="2.5" fill="#D95D39"/></svg>`,
  RGUHS: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="48" height="48" rx="12" fill="#11221D"/><path d="M24 11L36 17V25C36 32 30.5 36.5 24 38C17.5 36.5 12 32 12 25V17L24 11Z" stroke="#FAF8F4" stroke-width="2.2"/><path d="M19 24H29M24 19V29" stroke="#D95D39" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  ABVMU: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="48" height="48" rx="12" fill="#1E4439"/><path d="M24 12C20 17 20 22 24 25C28 22 28 17 24 12Z" fill="#D95D39"/><path d="M16 34H32M20 28H28L26 34H22L20 28Z" stroke="#FAF8F4" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  IISC: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="48" height="48" rx="12" fill="#11221D"/><circle cx="24" cy="24" r="9" stroke="#FAF8F4" stroke-width="2.2"/><circle cx="24" cy="24" r="3" fill="#D95D39"/><path d="M24 10V14M24 34V38M10 24H14M34 24H38" stroke="#FAF8F4" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  CCMB: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="48" height="48" rx="12" fill="#2B5B4E"/><path d="M16 12C16 20 32 20 32 28C32 33 24 36 16 36M32 12C32 20 16 20 16 28C16 33 24 36 32 36" stroke="#FAF8F4" stroke-width="2.2" stroke-linecap="round"/><circle cx="24" cy="24" r="2.5" fill="#D95D39"/></svg>`,
  JNCASR: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="48" height="48" rx="12" fill="#1E4439"/><ellipse cx="24" cy="24" rx="13" ry="5.5" transform="rotate(30 24 24)" stroke="#FAF8F4" stroke-width="2"/><ellipse cx="24" cy="24" rx="13" ry="5.5" transform="rotate(-30 24 24)" stroke="#FAF8F4" stroke-width="2"/><circle cx="24" cy="24" r="3" fill="#D95D39"/></svg>`,
  IITKGP: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="48" height="48" rx="12" fill="#11221D"/><path d="M14 34V21L24 13L34 21V34" stroke="#FAF8F4" stroke-width="2.2" stroke-linejoin="round"/><path d="M20 34V26H28V34" stroke="#D95D39" stroke-width="2.2"/></svg>`,
  INSA: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="48" height="48" rx="12" fill="#2B5B4E"/><circle cx="24" cy="24" r="11" stroke="#FAF8F4" stroke-width="2.2"/><path d="M24 16L26.5 21.5L32 24L26.5 26.5L24 32L21.5 26.5L16 24L21.5 21.5L24 16Z" fill="#D95D39"/></svg>`,
  TIFR: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="48" height="48" rx="12" fill="#1E4439"/><polygon points="24,12 36,34 12,34" stroke="#FAF8F4" stroke-width="2.3" stroke-linejoin="round"/><circle cx="24" cy="26" r="2.8" fill="#D95D39"/></svg>`
};

// All 13 Upcoming Research Opportunities
const OPPORTUNITIES = [
  {
    num: "01",
    title: "ICMR Short-Term Studentship (STS)",
    org: "ICMR / DHR",
    domain: "icmr.gov.in",
    orgKey: "ICMR",
    benefits: "₹60,000 fellowship",
    eligibility: "1st & 2nd-year MBBS/BDS"
  },
  {
    num: "02",
    title: "MedEngage Academic Research Grant",
    org: "Metropolis Foundation",
    domain: "metropolisindia.com",
    orgKey: "METROPOLIS",
    benefits: "Research project funding",
    eligibility: "MBBS, MD/MS, DNB"
  },
  {
    num: "03",
    title: "RGUHS Undergraduate Research Grant",
    org: "RGUHS",
    domain: "rguhs.ac.in",
    orgKey: "RGUHS",
    benefits: "Short-term research funding",
    eligibility: "Students in affiliated colleges"
  },
  {
    num: "04",
    title: "Atal Research Fund",
    org: "ABVMU, UP",
    domain: "abvmuup.edu.in",
    orgKey: "ABVMU",
    benefits: "Undergraduate project research grant",
    eligibility: "UG medical/dental students in affiliated colleges"
  },
  {
    num: "05",
    title: "ICMR Multidisciplinary Research Unit opportunities",
    org: "ICMR / DHR",
    domain: "icmr.gov.in",
    orgKey: "ICMR",
    benefits: "Research support through institutional projects",
    eligibility: "Primarily institution-led; student involvement depends on the project"
  },
  {
    num: "06",
    title: "IISc MBBS/MPH Internship",
    org: "IISc Bengaluru",
    domain: "iisc.ac.in",
    orgKey: "IISC",
    benefits: "₹35,000 consolidated stipend",
    eligibility: "MBBS / MPH students"
  },
  {
    num: "07",
    title: "MedSRT",
    org: "CSIR-CCMB Hyderabad",
    domain: "ccmb.res.in",
    orgKey: "CCMB",
    benefits: "Research training and laboratory exposure",
    eligibility: "Medical & Life Sciences students"
  },
  {
    num: "08",
    title: "CCMB Summer Training Programme",
    org: "CSIR-CCMB",
    domain: "ccmb.res.in",
    orgKey: "CCMB",
    benefits: "Hands-on research experience",
    eligibility: "Undergraduate & Postgraduate students"
  },
  {
    num: "09",
    title: "JNCASR Summer Research Fellowship",
    org: "JNCASR",
    domain: "jncasr.ac.in",
    orgKey: "JNCASR",
    benefits: "₹12,500/month + travel support",
    eligibility: "UG & PG science / medical students"
  },
  {
    num: "10",
    title: "GRISHMA UG Research Programme",
    org: "IIT Kharagpur",
    domain: "iitkgp.ac.in",
    orgKey: "IITKGP",
    benefits: "Up to ₹22,000/month",
    eligibility: "Undergraduate students"
  },
  {
    num: "11",
    title: "INSA Summer Research Fellowship",
    org: "INSA",
    domain: "insaindia.res.in",
    orgKey: "INSA",
    benefits: "Research placement and fellowship support",
    eligibility: "Eligibility varies by programme cycle"
  },
  {
    num: "12",
    title: "TIFR Visiting Students Research Programme",
    org: "TIFR",
    domain: "tifr.res.in",
    orgKey: "TIFR",
    benefits: "Research exposure and mentorship",
    eligibility: "Undergraduate & Master's students"
  },
  {
    num: "13",
    title: "CSIR-CCMB Project-Based Student Training",
    org: "CSIR-CCMB",
    domain: "ccmb.res.in",
    orgKey: "CCMB",
    benefits: "Six-month project-based training",
    eligibility: "Undergraduate & Postgraduate students"
  }
];

// Render Opportunities Slideshow
const slideshowTrack = document.getElementById("slideshowTrack");
const slideDots = document.getElementById("slideDots");
const slideCounter = document.getElementById("slideCounter");
const prevSlideBtn = document.getElementById("prevSlideBtn");
const nextSlideBtn = document.getElementById("nextSlideBtn");
const slideshowViewport = document.getElementById("slideshowViewport");
const slideshowProgressBar = document.getElementById("slideshowProgressBar");

let currentSlide = 0;
let autoPlayTimer = null;

function renderSlideshow() {
  slideshowTrack.innerHTML = OPPORTUNITIES.map(
    (item) => `
      <article class="opp-slide">
        <div class="opp-slide-top">
          <div class="opp-org-wrap">
            <div class="opp-org-logo">
              <img
                src="https://www.google.com/s2/favicons?domain=${item.domain}&sz=128"
                alt="${item.org} logo"
                loading="lazy"
                onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
              />
              <span class="opp-logo-fallback" style="display:none;" aria-hidden="true">${ORG_LOGOS[item.orgKey]}</span>
            </div>
            <div>
              <span class="mono-tag">OPPORTUNITY #${item.num}</span>
              <div class="opp-org-name">${item.org}</div>
            </div>
          </div>
          <span class="opp-benefit-pill">${item.benefits}</span>
        </div>

        <h3 class="opp-title">${item.title}</h3>

        <div class="opp-details-grid">
          <div class="opp-detail-box">
            <span class="opp-detail-label">Organisation</span>
            <strong>${item.org}</strong>
          </div>
          <div class="opp-detail-box">
            <span class="opp-detail-label">Benefits / Funding</span>
            <strong>${item.benefits}</strong>
          </div>
          <div class="opp-detail-box">
            <span class="opp-detail-label">Eligibility</span>
            <strong>${item.eligibility}</strong>
          </div>
        </div>
      </article>
    `
  ).join("");

  slideDots.innerHTML = OPPORTUNITIES.map(
    (item, idx) => `
      <button type="button" class="slide-dot ${idx === 0 ? "active" : ""}" data-slide="${idx}" aria-label="View ${item.title}">
        ${item.num} · ${item.org}
      </button>
    `
  ).join("");

  slideDots.querySelectorAll(".slide-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      goToSlide(Number(dot.dataset.slide));
      restartAutoPlay();
    });
  });
}

function restartProgressBar() {
  if (!slideshowProgressBar) return;
  slideshowProgressBar.classList.remove("running");
  void slideshowProgressBar.offsetWidth; // trigger reflow to restart 3s animation
  slideshowProgressBar.classList.add("running");
}

function goToSlide(index) {
  currentSlide = (index + OPPORTUNITIES.length) % OPPORTUNITIES.length;
  slideshowTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
  slideCounter.textContent = `${String(currentSlide + 1).padStart(2, "0")} / ${OPPORTUNITIES.length}`;

  slideDots.querySelectorAll(".slide-dot").forEach((dot, idx) => {
    dot.classList.toggle("active", idx === currentSlide);
  });
  restartProgressBar();
}

function startAutoPlay() {
  stopAutoPlay();
  restartProgressBar();
  autoPlayTimer = setInterval(() => goToSlide(currentSlide + 1), 3000);
}

function stopAutoPlay() {
  if (autoPlayTimer) {
    clearInterval(autoPlayTimer);
    autoPlayTimer = null;
  }
  if (slideshowProgressBar) {
    slideshowProgressBar.classList.remove("running");
  }
}

function restartAutoPlay() {
  stopAutoPlay();
  startAutoPlay();
}

prevSlideBtn.addEventListener("click", () => {
  goToSlide(currentSlide - 1);
  restartAutoPlay();
});

nextSlideBtn.addEventListener("click", () => {
  goToSlide(currentSlide + 1);
  restartAutoPlay();
});

slideshowViewport.addEventListener("mouseenter", stopAutoPlay);
slideshowViewport.addEventListener("mouseleave", startAutoPlay);

renderSlideshow();
goToSlide(0);
startAutoPlay();

// 10-Page Vibrant Expert Mentors Slideshow (Temporary Showcase)
const MENTORS = [
  {
    page: "01",
    initials: "RJ",
    name: "Dr. Ramkrushna Jadhav",
    role: "Lead Mentor & Program Manager · Clinical Research",
    specialty: "Protocol Design & Literature Synthesis",
    bio: "Guides undergraduate and healthcare students from initial clinical curiosity to structured PICO formulation, PubMed synthesis, and review-ready research protocols.",
    tags: ["PICO & FINER", "Study Design", "Cohort Lead"],
    theme: "theme-forest"
  },
  {
    page: "02",
    initials: "M2",
    name: "Clinical Trials & Ethics Mentor",
    role: "Temporary Mentor Slot #02 · Clinical Research",
    specialty: "IEC Submissions & Good Clinical Practice",
    bio: "Supports student researchers in preparing Institutional Ethics Committee (IEC) applications, informed consent forms, and ethical study checklists.",
    tags: ["GCP Guidelines", "IEC Approval", "Informed Consent"],
    theme: "theme-terracotta"
  },
  {
    page: "03",
    initials: "M3",
    name: "Biostatistics & Sample Size Mentor",
    role: "Temporary Mentor Slot #03 · Applied Biostatistics",
    specialty: "Sample Size & Data Analysis Plans",
    bio: "Helps applicants choose appropriate statistical tests, calculate sample sizes, and structure clean data collection sheets for observational studies.",
    tags: ["Sample Size", "SPSS / Jamovi", "Data Modeling"],
    theme: "theme-teal"
  },
  {
    page: "04",
    initials: "M4",
    name: "ICMR STS & UG Grants Mentor",
    role: "Temporary Mentor Slot #04 · Fellowship Advisor",
    specialty: "ICMR STS, RGUHS & Undergraduate Grants",
    bio: "Mentors 1st and 2nd-year MBBS/BDS students on crafting concise, high-impact proposals tailored for national undergraduate research fellowships.",
    tags: ["ICMR STS", "Grant Writing", "Feasibility"],
    theme: "theme-ochre"
  },
  {
    page: "05",
    initials: "M5",
    name: "PubMed & Systematic Review Mentor",
    role: "Temporary Mentor Slot #05 · Evidence Synthesis",
    specialty: "MeSH Search & Evidence Matrices",
    bio: "Trains students on Boolean search strings, PRISMA screening workflows, and building multi-paper evidence matrices without missing key literature.",
    tags: ["PubMed MeSH", "PRISMA", "Narrative Reviews"],
    theme: "theme-plum"
  },
  {
    page: "06",
    initials: "M6",
    name: "Case Reports & Letters Mentor",
    role: "Temporary Mentor Slot #06 · Clinical Writing",
    specialty: "CARE Guidelines & Short-Form Manuscripts",
    bio: "Walks students through identifying rare clinical cases, obtaining patient consent, and structuring Letters to the Editor for indexed journals.",
    tags: ["CARE Checklist", "Case Reports", "Fast-Track CV"],
    theme: "theme-forest"
  },
  {
    page: "07",
    initials: "M7",
    name: "Public Health & Epidemiology Mentor",
    role: "Temporary Mentor Slot #07 · Community Medicine",
    specialty: "Cross-Sectional & Survey Studies",
    bio: "Guides web-based and community observational studies, questionnaire validation, and minimizing selection and recall bias.",
    tags: ["Epidemiology", "Survey Design", "Bias Control"],
    theme: "theme-terracotta"
  },
  {
    page: "08",
    initials: "M8",
    name: "Pharmacology & Clinical Audit Mentor",
    role: "Temporary Mentor Slot #08 · Therapeutics",
    specialty: "Pharmacovigilance & Prescription Audits",
    bio: "Mentors medical and pharmacy students on drug-utilization studies, adverse drug reaction reporting, and hospital clinical audits.",
    tags: ["Pharmacovigilance", "Clinical Audit", "Drug Safety"],
    theme: "theme-teal"
  },
  {
    page: "09",
    initials: "M9",
    name: "USMLE & PG Research Mentor",
    role: "Temporary Mentor Slot #09 · Career & CV Strategy",
    specialty: "Research Portfolio & Summer Fellowships",
    bio: "Advises applicants targeting IISc, CCMB, TIFR, and international residency pathways on building a credible, plagiarism-free research portfolio.",
    tags: ["USMLE / PG CV", "Fellowship Prep", "ORCID Profile"],
    theme: "theme-ochre"
  },
  {
    page: "10",
    initials: "M10",
    name: "Scientific Editorial & Peer Review Mentor",
    role: "Temporary Mentor Slot #10 · Journal Publishing",
    specialty: "Predatory Journal Screening & Defense",
    bio: "Leads mock protocol defenses, manuscript polishing, and journal selection across PubMed, Scopus, and DOAJ-indexed publications.",
    tags: ["Peer Review", "Indexed Journals", "Mock Defense"],
    theme: "theme-plum"
  }
];

const mentorTrack = document.getElementById("mentorTrack");
const mentorDots = document.getElementById("mentorDots");
const mentorCounter = document.getElementById("mentorCounter");
const prevMentorBtn = document.getElementById("prevMentorBtn");
const nextMentorBtn = document.getElementById("nextMentorBtn");
const mentorViewport = document.getElementById("mentorViewport");
const mentorProgressBar = document.getElementById("mentorProgressBar");

let currentMentor = 0;
let mentorTimer = null;

function renderMentorSlideshow() {
  mentorTrack.innerHTML = MENTORS.map(
    (m) => `
      <article class="mentor-slide ${m.theme}">
        <div class="mentor-slide-badge" aria-hidden="true">
          ${m.initials}
          <span>PAGE ${m.page}</span>
        </div>
        <div class="mentor-slide-content">
          <span class="mono-tag">EXPERT MENTOR ${m.page} / 10 · ${m.specialty}</span>
          <h3>${m.name}</h3>
          <p class="mentor-slide-role">${m.role}</p>
          <p class="mentor-slide-bio">${m.bio}</p>
          <div class="mentor-slide-tags">
            ${m.tags.map((t) => `<span class="mentor-slide-pill">${t}</span>`).join("")}
          </div>
        </div>
      </article>
    `
  ).join("");

  mentorDots.innerHTML = MENTORS.map(
    (m, idx) => `
      <button type="button" class="slide-dot ${idx === 0 ? "active" : ""}" data-mentor="${idx}" aria-label="View Mentor Page ${m.page}">
        ${m.page} · ${m.initials}
      </button>
    `
  ).join("");

  mentorDots.querySelectorAll(".slide-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      goToMentor(Number(dot.dataset.mentor));
      restartMentorAutoPlay();
    });
  });
}

function restartMentorProgress() {
  if (!mentorProgressBar) return;
  mentorProgressBar.classList.remove("running");
  void mentorProgressBar.offsetWidth;
  mentorProgressBar.classList.add("running");
}

function goToMentor(index) {
  currentMentor = (index + MENTORS.length) % MENTORS.length;
  mentorTrack.style.transform = `translateX(-${currentMentor * 100}%)`;
  mentorCounter.textContent = `${String(currentMentor + 1).padStart(2, "0")} / ${MENTORS.length}`;
  mentorDots.querySelectorAll(".slide-dot").forEach((dot, idx) => {
    dot.classList.toggle("active", idx === currentMentor);
  });
  restartMentorProgress();
}

function startMentorAutoPlay() {
  stopMentorAutoPlay();
  restartMentorProgress();
  mentorTimer = setInterval(() => goToMentor(currentMentor + 1), 3000);
}

function stopMentorAutoPlay() {
  if (mentorTimer) {
    clearInterval(mentorTimer);
    mentorTimer = null;
  }
  if (mentorProgressBar) {
    mentorProgressBar.classList.remove("running");
  }
}

function restartMentorAutoPlay() {
  stopMentorAutoPlay();
  startMentorAutoPlay();
}

prevMentorBtn.addEventListener("click", () => {
  goToMentor(currentMentor - 1);
  restartMentorAutoPlay();
});

nextMentorBtn.addEventListener("click", () => {
  goToMentor(currentMentor + 1);
  restartMentorAutoPlay();
});

mentorViewport.addEventListener("mouseenter", stopMentorAutoPlay);
mentorViewport.addEventListener("mouseleave", startMentorAutoPlay);

renderMentorSlideshow();
goToMentor(0);
startMentorAutoPlay();

// ============================================================
// NATIONAL CONFERENCES (INDIA) LOGOS & SLIDESHOW
// ============================================================
const NATIONAL_LOGOS = {
  AICOG: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" rx="16" fill="#8C351D"/><circle cx="32" cy="22" r="7" stroke="#FAF8F4" stroke-width="2.5"/><path d="M18 46C18 37.5 24.3 32 32 32C39.7 32 46 37.5 46 46" stroke="#FCD5C5" stroke-width="2.6" stroke-linecap="round"/><circle cx="32" cy="40" r="4" fill="#FAF8F4"/></svg>`,
  OSSICON: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" rx="16" fill="#0F4C5C"/><path d="M20 42L32 20L44 42" stroke="#FAF8F4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="36" r="6" fill="#E36414"/><path d="M16 48H48" stroke="#94D2BD" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  MDSICON: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" rx="16" fill="#1D3557"/><circle cx="20" cy="24" r="4.5" fill="#A8DADC"/><circle cx="44" cy="24" r="4.5" fill="#F4A261"/><circle cx="32" cy="42" r="5.5" fill="#E76F51"/><path d="M24 26L40 26M22 28L30 38M42 28L34 38" stroke="#FAF8F4" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  IRIA: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" rx="16" fill="#14213D"/><rect x="15" y="15" width="34" height="34" rx="8" stroke="#48CAE4" stroke-width="2.4"/><circle cx="32" cy="32" r="9" stroke="#FAF8F4" stroke-width="2.4"/><path d="M32 19V23M32 41V45M19 32H23M41 32H45" stroke="#FCA311" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  DERMACON: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" rx="16" fill="#7F2B4F"/><path d="M32 14C42 24 46 31 46 38C46 45.7 39.7 52 32 52C24.3 52 18 45.7 18 38C18 31 22 24 32 14Z" stroke="#FAF8F4" stroke-width="2.4"/><circle cx="32" cy="38" r="6" stroke="#FCD5C5" stroke-width="2.2"/><circle cx="32" cy="38" r="2.5" fill="#FAF8F4"/></svg>`,
  ICOH: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" rx="16" fill="#1E4439"/><circle cx="32" cy="32" r="16" stroke="#FAF8F4" stroke-width="2.2"/><path d="M24 32H40M32 24V40" stroke="#D95D39" stroke-width="3.2" stroke-linecap="round"/><path d="M16 32C16 25 23 19 32 19C41 19 48 25 48 32" stroke="#B9D4CA" stroke-width="1.8" stroke-dasharray="3 3"/></svg>`,
  ICASET: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" rx="16" fill="#2B5B4E"/><ellipse cx="32" cy="32" rx="18" ry="7.5" transform="rotate(30 32 32)" stroke="#FAF8F4" stroke-width="2.2"/><ellipse cx="32" cy="32" rx="18" ry="7.5" transform="rotate(-30 32 32)" stroke="#F4A98E" stroke-width="2.2"/><circle cx="32" cy="32" r="4.5" fill="#FAF8F4"/></svg>`
};

const CONFERENCES = [
  {
    num: "01",
    short: "AICOG 2027",
    logoKey: "AICOG",
    photo: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=1000&q=80",
    title: "AICOG 2027 (Obstetrics & Gynecology)",
    dates: "January 6–10, 2027",
    location: "Surat, India",
    organizer: "Federation of Obstetric and Gynaecological Societies of India (FOGSI) – Surat Society",
    focus: "Clinical updates, maternal health, and surgical practices.",
    statusNote: "Listings indicate registration has closed for standard slots; check for observer/late passes if needed."
  },
  {
    num: "02",
    short: "OSSICON 2027",
    logoKey: "OSSICON",
    photo: "assets/conf-ossicon.jpg",
    title: "OSSICON 2027 (Bariatric & Metabolic Surgery)",
    dates: "January 7–9, 2027",
    location: "Hyderabad, India",
    organizer: "Obesity & Metabolic Surgery Society of India (OSSI)",
    focus: "Metabolic research, surgical techniques, and perioperative care.",
    statusNote: "Annual national congress featuring live surgical sessions and metabolic research symposia."
  },
  {
    num: "03",
    short: "MDSICON 2027",
    logoKey: "MDSICON",
    photo: "assets/conf-mdsicon.jpg",
    title: "MDSICON 2027 (Neurology / Movement Disorders)",
    dates: "January 7–10, 2027",
    location: "Chennai, India",
    organizer: "Movement Disorders Society of India (MDSI)",
    focus: "Neurodegenerative research, diagnostics, and therapeutics.",
    statusNote: "Focused scientific sessions on clinical neurology, neuro-diagnostics, and movement disorder therapeutics."
  },
  {
    num: "04",
    short: "IRIA 2027",
    logoKey: "IRIA",
    photo: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1000&q=80",
    title: "IRIA 2027 (Radiology & Imaging)",
    dates: "January 7–10, 2027",
    location: "New Delhi, India",
    organizer: "Indian Radiology and Imaging Association (IRIA)",
    focus: "Cross-sectional imaging, interventional radiology, and AI in diagnostics.",
    statusNote: "National radiology conference featuring hands-on imaging workshops and AI diagnostic tracks."
  },
  {
    num: "05",
    short: "DERMACON 2027",
    logoKey: "DERMACON",
    photo: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80",
    title: "DERMACON 2027 (Dermatology)",
    dates: "Starts February 4, 2027",
    location: "Gandhinagar, India",
    organizer: "3rd International and 55th National Conference of IADVL",
    focus: "Clinical dermatology, dermatosurgery, and translational skin research.",
    statusNote: "Joint international & national dermatology congress with dermatosurgery & translational tracks."
  },
  {
    num: "06",
    short: "ICOH 2027",
    logoKey: "ICOH",
    photo: "assets/conf-icoh.jpg",
    title: "ICOH 2027 (35th International Congress on Occupational Health)",
    dates: "Starts February 12, 2027",
    location: "Mumbai, India",
    organizer: "International Commission on Occupational Health (ICOH)",
    focus: "Global and national occupational medicine, workplace epidemiology, and environmental health.",
    statusNote: "35th global congress hosted in Mumbai covering occupational epidemiology & public health."
  },
  {
    num: "07",
    short: "ICASET / SciTech",
    logoKey: "ICASET",
    photo: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1000&q=80",
    title: "ICASET-2027 / SciTech 2027 (Multidisciplinary Science & Engineering Research)",
    dates: "March 17–18, 2027",
    location: "Chennai, India (Hybrid: JP Hotel Chennai + virtual)",
    organizer: "Organized with IFERP Academy",
    focus: "10 SDG-aligned multidisciplinary research tracks.",
    statusNote: "Key milestones: Early-bird registration (Jan 2, 2027), abstract submission (Jan 17, 2027), camera-ready submission (Feb 17, 2027)."
  }
];

const confTrack = document.getElementById("confTrack");
const confDots = document.getElementById("confDots");
const confCounter = document.getElementById("confCounter");
const prevConfBtn = document.getElementById("prevConfBtn");
const nextConfBtn = document.getElementById("nextConfBtn");
const confViewport = document.getElementById("confViewport");
const confProgressBar = document.getElementById("confProgressBar");

let currentConf = 0;
let confTimer = null;

function renderConfSlideshow() {
  if (!confTrack) return;
  confTrack.innerHTML = CONFERENCES.map(
    (c) => `
      <article class="conf-slide">
        <div class="conf-photo-panel">
          <img
            class="conf-photo-img"
            src="${c.photo}"
            alt="${c.short} — ${c.location}"
            loading="lazy"
          />
          <div class="conf-floating-logo" title="${c.short} logo">
            <span class="conf-floating-logo-svg" aria-hidden="true">${NATIONAL_LOGOS[c.logoKey]}</span>
            <span class="conf-floating-logo-name">${c.short}</span>
          </div>
        </div>

        <div class="conf-body">
          <div class="conf-slide-header">
            <div class="conf-org-badge" aria-hidden="true">${NATIONAL_LOGOS[c.logoKey]}</div>
            <div>
              <span class="mono-tag">CONFERENCE #${c.num} · ${c.location}</span>
              <h3>${c.title}</h3>
            </div>
          </div>

          <div class="conf-meta-grid">
            <div class="conf-meta-item"><strong>Dates:</strong> ${c.dates}</div>
            <div class="conf-meta-item"><strong>Location:</strong> ${c.location}</div>
            <div class="conf-meta-item"><strong>Organizer / Focus:</strong> ${c.organizer}; ${c.focus}</div>
          </div>

          <div class="conf-note">
            <strong>Status &amp; Milestones:</strong> ${c.statusNote}
          </div>
        </div>
      </article>
    `
  ).join("");

  confDots.innerHTML = CONFERENCES.map(
    (c, idx) => `
      <button type="button" class="slide-dot ${idx === 0 ? "active" : ""}" data-conf="${idx}" aria-label="View ${c.short}">
        ${c.num} · ${c.short}
      </button>
    `
  ).join("");

  confDots.querySelectorAll(".slide-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      goToConf(Number(dot.dataset.conf));
      restartConfAutoPlay();
    });
  });
}

function restartConfProgress() {
  if (!confProgressBar) return;
  confProgressBar.classList.remove("running");
  void confProgressBar.offsetWidth;
  confProgressBar.classList.add("running");
}

function goToConf(index) {
  currentConf = (index + CONFERENCES.length) % CONFERENCES.length;
  confTrack.style.transform = `translateX(-${currentConf * 100}%)`;
  confCounter.textContent = `${String(currentConf + 1).padStart(2, "0")} / ${String(CONFERENCES.length).padStart(2, "0")}`;
  confDots.querySelectorAll(".slide-dot").forEach((dot, idx) => {
    dot.classList.toggle("active", idx === currentConf);
  });
  restartConfProgress();
}

function startConfAutoPlay() {
  stopConfAutoPlay();
  restartConfProgress();
  confTimer = setInterval(() => goToConf(currentConf + 1), 4000);
}

function stopConfAutoPlay() {
  if (confTimer) {
    clearInterval(confTimer);
    confTimer = null;
  }
  if (confProgressBar) {
    confProgressBar.classList.remove("running");
  }
}

function restartConfAutoPlay() {
  stopConfAutoPlay();
  startConfAutoPlay();
}

if (prevConfBtn && nextConfBtn && confViewport) {
  prevConfBtn.addEventListener("click", () => {
    goToConf(currentConf - 1);
    restartConfAutoPlay();
  });

  nextConfBtn.addEventListener("click", () => {
    goToConf(currentConf + 1);
    restartConfAutoPlay();
  });

  confViewport.addEventListener("mouseenter", stopConfAutoPlay);
  confViewport.addEventListener("mouseleave", startConfAutoPlay);

  renderConfSlideshow();
  goToConf(0);
  startConfAutoPlay();
}

// ============================================================
// INTERNATIONAL CONFERENCES (GLOBAL) LOGO MARQUEE & SLIDESHOW
// ============================================================
const GLOBAL_LOGOS = {
  WHX: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" rx="16" fill="#0F3D3E"/><circle cx="32" cy="32" r="18" stroke="#FAF8F4" stroke-width="2.2" stroke-dasharray="4 3"/><path d="M16 32H48M32 14C25 22 25 42 32 50M32 14C39 22 39 42 32 50" stroke="#78C2AD" stroke-width="2"/><circle cx="46" cy="18" r="4" fill="#D95D39"/></svg>`,
  ASCO: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" rx="16" fill="#1E3A5F"/><path d="M32 14L48 23V41L32 50L16 41V23L32 14Z" stroke="#FAF8F4" stroke-width="2.4"/><path d="M26 32H38M32 26V38" stroke="#F4A98E" stroke-width="3" stroke-linecap="round"/></svg>`,
  ESMO: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" rx="16" fill="#5B2333"/><circle cx="32" cy="32" r="16" stroke="#FAF8F4" stroke-width="2.2"/><circle cx="32" cy="32" r="8" stroke="#F4A98E" stroke-width="2.4"/><circle cx="32" cy="32" r="3" fill="#FAF8F4"/></svg>`,
  ECR: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" rx="16" fill="#1B365D"/><rect x="16" y="18" width="32" height="28" rx="6" stroke="#FAF8F4" stroke-width="2.2"/><path d="M22 34L28 28L34 36L42 25" stroke="#56CFE1" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  ATTD: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" rx="16" fill="#214E34"/><path d="M32 14C24 26 20 33 20 40C20 46.6 25.4 52 32 52C38.6 52 44 46.6 44 40C44 33 40 26 32 14Z" stroke="#FAF8F4" stroke-width="2.4"/><path d="M24 39H28L31 33L34 43L37 39H40" stroke="#F4A98E" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  ECCO: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" rx="16" fill="#3B2F63"/><circle cx="24" cy="32" r="10" stroke="#FAF8F4" stroke-width="2.2"/><circle cx="40" cy="32" r="10" stroke="#F4A98E" stroke-width="2.2"/><circle cx="32" cy="32" r="3" fill="#FAF8F4"/></svg>`,
  GLOBAL: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" rx="16" fill="#1E4439"/><circle cx="32" cy="32" r="17" stroke="#FAF8F4" stroke-width="2.2"/><ellipse cx="32" cy="32" rx="8" ry="17" stroke="#B9D4CA" stroke-width="2"/><path d="M15 32H49" stroke="#D95D39" stroke-width="2.4"/></svg>`
};

const GLOBAL_CONFERENCES = [
  {
    num: "01",
    short: "WHX Dubai 2027",
    orgKey: "WHX",
    photo: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=80",
    title: "WHX Dubai 2027 (World Health Expo)",
    dates: "Starts January 26, 2027",
    location: "Dubai, United Arab Emirates",
    focus: "Large-scale health systems, medtech, clinical innovation, and international healthcare partnerships.",
    theme: "theme-teal"
  },
  {
    num: "02",
    short: "ASCO GU 2027",
    orgKey: "ASCO",
    photo: "assets/global-asco.jpg",
    title: "ASCO Genitourinary Cancers Symposium 2027 (ASCO GU)",
    dates: "Starts February 11, 2027",
    location: "San Francisco, United States",
    focus: "Oncology trials, precision therapeutics, and multidisciplinary GU cancer research.",
    theme: "theme-navy"
  },
  {
    num: "03",
    short: "ESMO TAT 2027",
    orgKey: "ESMO",
    photo: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80",
    title: "ESMO Targeted Anticancer Therapies Congress 2027 (TAT 2027)",
    dates: "Starts February 22, 2027",
    location: "Paris, France",
    focus: "Early-phase drug development, biomarkers, and targeted oncology pipelines.",
    theme: "theme-terracotta"
  },
  {
    num: "04",
    short: "ECR 2027",
    orgKey: "ECR",
    photo: "assets/global-ecr.jpg",
    title: "ECR 2027 (European Congress of Radiology)",
    dates: "Starts March 3, 2027",
    location: "Vienna, Austria",
    focus: "European and global imaging science, radiomics, and workflow automation.",
    theme: "theme-navy"
  },
  {
    num: "05",
    short: "ATTD 2027",
    orgKey: "ATTD",
    photo: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80",
    title: "ATTD 2027 (Advanced Technologies & Treatments for Diabetes)",
    dates: "Starts March 3, 2027",
    location: "Paris, France",
    focus: "CGM systems, automated insulin delivery, digital endocrinology, and cardiometabolic outcomes.",
    theme: "theme-forest"
  },
  {
    num: "06",
    short: "ECCO 2027",
    orgKey: "ECCO",
    photo: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80",
    title: "ECCO 2027 (22nd Congress of the European Crohn's and Colitis Organisation)",
    dates: "Starts March 3, 2027",
    location: "Copenhagen, Denmark",
    focus: "IBD pathogenesis, biologics/small molecules, and translational gastroenterology.",
    theme: "theme-plum"
  },
  {
    num: "07",
    short: "Later-2027 Congresses",
    orgKey: "GLOBAL",
    photo: "assets/global-later2027.jpg",
    title: "Later-2027 Research & Clinical Congresses",
    dates: "Sep 27–29, 2027 & Oct 21–27, 2027",
    location: "London, UK & Orlando, USA",
    focus: "London (Sep 27–29): clinical & translational oncology, cardiology, and gastroenterology. Orlando (Oct 21–27): infectious diseases/One Health, neurology, vaccines, diabetes/endocrinology, and obesity management.",
    theme: "theme-ochre"
  }
];

const globalLogoTrack = document.getElementById("globalLogoTrack");
const globalConfTrack = document.getElementById("globalConfTrack");
const globalConfDots = document.getElementById("globalConfDots");
const globalConfCounter = document.getElementById("globalConfCounter");
const prevGlobalBtn = document.getElementById("prevGlobalBtn");
const nextGlobalBtn = document.getElementById("nextGlobalBtn");
const globalConfViewport = document.getElementById("globalConfViewport");
const globalConfProgressBar = document.getElementById("globalConfProgressBar");

let currentGlobalConf = 0;
let globalConfTimer = null;

function renderGlobalLogoMarquee() {
  if (!globalLogoTrack) return;
  const itemsHtml = GLOBAL_CONFERENCES.map(
    (c, idx) => `
      <button type="button" class="logo-marquee-item" data-global-slide="${idx}" aria-label="Show ${c.short}">
        <span class="logo-marquee-icon" aria-hidden="true">${GLOBAL_LOGOS[c.orgKey]}</span>
        <span class="logo-marquee-text">
          <strong>${c.short}</strong>
          <small>${c.location.split(",")[0]}</small>
        </span>
      </button>
    `
  ).join("");
  // Duplicate for seamless continuous animation
  globalLogoTrack.innerHTML = itemsHtml + itemsHtml;

  globalLogoTrack.querySelectorAll(".logo-marquee-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      goToGlobalConf(Number(btn.dataset.globalSlide));
      restartGlobalAutoPlay();
    });
  });
}

function renderGlobalSlideshow() {
  if (!globalConfTrack) return;
  globalConfTrack.innerHTML = GLOBAL_CONFERENCES.map(
    (c) => `
      <article class="global-conf-slide ${c.theme}">
        <div class="global-photo-panel">
          <img
            class="global-photo-img"
            src="${c.photo}"
            alt="${c.short} — ${c.location}"
            loading="lazy"
          />
          <div class="global-floating-logo">
            <span class="global-floating-logo-svg" aria-hidden="true">${GLOBAL_LOGOS[c.orgKey]}</span>
            <span class="global-floating-logo-name">${c.short}</span>
          </div>
        </div>

        <div class="global-conf-content">
          <div class="global-conf-header">
            <div class="global-logo-orb" aria-hidden="true">
              ${GLOBAL_LOGOS[c.orgKey]}
            </div>
            <div>
              <span class="mono-tag">GLOBAL CONGRESS ${c.num} / 07 · ${c.location}</span>
              <h3>${c.title}</h3>
            </div>
          </div>
          <div class="global-meta-row">
            <div class="global-meta-pill"><strong>Dates:</strong> ${c.dates}</div>
            <div class="global-meta-pill"><strong>Location:</strong> ${c.location}</div>
          </div>
          <p class="global-conf-focus"><strong>Focus:</strong> ${c.focus}</p>
        </div>
      </article>
    `
  ).join("");

  globalConfDots.innerHTML = GLOBAL_CONFERENCES.map(
    (c, idx) => `
      <button type="button" class="slide-dot ${idx === 0 ? "active" : ""}" data-global-dot="${idx}" aria-label="View ${c.short}">
        ${c.num} · ${c.short}
      </button>
    `
  ).join("");

  globalConfDots.querySelectorAll(".slide-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      goToGlobalConf(Number(dot.dataset.globalDot));
      restartGlobalAutoPlay();
    });
  });
}

function restartGlobalProgress() {
  if (!globalConfProgressBar) return;
  globalConfProgressBar.classList.remove("running");
  void globalConfProgressBar.offsetWidth;
  globalConfProgressBar.classList.add("running");
}

function goToGlobalConf(index) {
  currentGlobalConf = (index + GLOBAL_CONFERENCES.length) % GLOBAL_CONFERENCES.length;
  globalConfTrack.style.transform = `translateX(-${currentGlobalConf * 100}%)`;
  globalConfCounter.textContent = `${String(currentGlobalConf + 1).padStart(2, "0")} / ${String(GLOBAL_CONFERENCES.length).padStart(2, "0")}`;
  globalConfDots.querySelectorAll(".slide-dot").forEach((dot, idx) => {
    dot.classList.toggle("active", idx === currentGlobalConf);
  });
  globalLogoTrack.querySelectorAll(".logo-marquee-item").forEach((item) => {
    item.classList.toggle("active", Number(item.dataset.globalSlide) === currentGlobalConf);
  });
  globalConfTrack.querySelectorAll(".global-conf-slide").forEach((slide, idx) => {
    slide.classList.toggle("is-active", idx === currentGlobalConf);
  });
  restartGlobalProgress();
}

function startGlobalAutoPlay() {
  stopGlobalAutoPlay();
  restartGlobalProgress();
  globalConfTimer = setInterval(() => goToGlobalConf(currentGlobalConf + 1), 3800);
}

function stopGlobalAutoPlay() {
  if (globalConfTimer) {
    clearInterval(globalConfTimer);
    globalConfTimer = null;
  }
  if (globalConfProgressBar) {
    globalConfProgressBar.classList.remove("running");
  }
}

function restartGlobalAutoPlay() {
  stopGlobalAutoPlay();
  startGlobalAutoPlay();
}

if (prevGlobalBtn && nextGlobalBtn && globalConfViewport) {
  prevGlobalBtn.addEventListener("click", () => {
    goToGlobalConf(currentGlobalConf - 1);
    restartGlobalAutoPlay();
  });

  nextGlobalBtn.addEventListener("click", () => {
    goToGlobalConf(currentGlobalConf + 1);
    restartGlobalAutoPlay();
  });

  globalConfViewport.addEventListener("mouseenter", stopGlobalAutoPlay);
  globalConfViewport.addEventListener("mouseleave", startGlobalAutoPlay);

  renderGlobalLogoMarquee();
  renderGlobalSlideshow();
  goToGlobalConf(0);
  startGlobalAutoPlay();
}

// Upcoming Launches Waitlist Form
const launchAlertForm = document.getElementById("launchAlertForm");
const launchEmail = document.getElementById("launchEmail");
const launchStatus = document.getElementById("launchStatus");

if (launchAlertForm) {
  launchAlertForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = launchEmail.value.trim();
    if (!email) return;

    const payload = {
      timestamp: new Date().toISOString(),
      type: "launch_alert",
      email
    };

    try {
      const saved = JSON.parse(localStorage.getItem("researchsite_launch_alerts") || "[]");
      saved.push(payload);
      localStorage.setItem("researchsite_launch_alerts", JSON.stringify(saved));
    } catch {
      // Ignore storage errors
    }

    await Promise.allSettled([
      submitToGoogleSheets(payload),
      submitToWeb3Forms({ ...payload, name: "Launch Subscriber", track: "Upcoming Launches" })
    ]);

    launchStatus.textContent = `You're on the list! We'll send upcoming launch updates to ${email}.`;
    launchAlertForm.reset();
  });
}

// FAQ Accordion
document.querySelectorAll(".faq-question").forEach((btn) => {
  btn.addEventListener("click", () => {
    const answer = btn.nextElementSibling;
    const isExpanded = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!isExpanded));
    btn.querySelector(".faq-icon").textContent = isExpanded ? "+" : "−";
    answer.hidden = isExpanded;
  });
});

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileDrawer = document.getElementById("mobileDrawer");

mobileMenuBtn.addEventListener("click", () => {
  const open = mobileDrawer.hidden;
  mobileDrawer.hidden = !open;
  mobileMenuBtn.setAttribute("aria-expanded", String(open));
});

mobileDrawer.querySelectorAll("a, button").forEach((el) => {
  el.addEventListener("click", () => {
    mobileDrawer.hidden = true;
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  });
});

// Registration Modal
const registerModal = document.getElementById("registerModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const doneModalBtn = document.getElementById("doneModalBtn");
const regTrack = document.getElementById("regTrack");
const registrationForm = document.getElementById("registrationForm");
const registerFormView = document.getElementById("registerFormView");
const registerSuccessView = document.getElementById("registerSuccessView");
const successSummary = document.getElementById("successSummary");
const podTicket = document.getElementById("podTicket");
const regSubmitBtn = document.getElementById("regSubmitBtn");
const regStatusTag = document.getElementById("regStatusTag");
const proceedPaymentBtn = document.getElementById("proceedPaymentBtn");
const upiBox = document.getElementById("upiBox");
const upiAmountText = document.getElementById("upiAmountText");
const copyUpiBtn = document.getElementById("copyUpiBtn");
const whatsappConfirmBtn = document.getElementById("whatsappConfirmBtn");

copyUpiBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(INTEGRATION_CONFIG.upiNumber);
    copyUpiBtn.textContent = "Copied!";
    setTimeout(() => {
      copyUpiBtn.textContent = "Copy Number";
    }, 1500);
  } catch {
    copyUpiBtn.textContent = INTEGRATION_CONFIG.upiNumber;
  }
});

function openRegisterModal(trackName) {
  if (trackName) regTrack.value = trackName;
  registerFormView.hidden = false;
  registerSuccessView.hidden = true;
  registerModal.hidden = false;
}

function closeRegisterModal() {
  registerModal.hidden = true;
}

const heroApplyBtn = document.getElementById("heroApplyBtn");
const heroApplyPrice = document.getElementById("heroApplyPrice");
const heroTrackPrices = {
  "Beginner | Explore & Discover": "Free",
  "Intermediate | Build & Publish": "₹199",
  "Advanced | Lead & Innovate": "₹499"
};

document.querySelectorAll(".hero-track-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    const selectedTrack = pill.dataset.heroTrack;
    document.querySelectorAll(".hero-track-pill").forEach((p) => p.classList.toggle("active", p === pill));
    if (heroApplyBtn) heroApplyBtn.dataset.openRegister = selectedTrack;
    if (heroApplyPrice) heroApplyPrice.textContent = heroTrackPrices[selectedTrack] || "₹199";
  });
});

document.querySelectorAll("[data-open-register]").forEach((btn) => {
  btn.addEventListener("click", () => openRegisterModal(btn.dataset.openRegister));
});

closeModalBtn.addEventListener("click", closeRegisterModal);
doneModalBtn.addEventListener("click", closeRegisterModal);
registerModal.addEventListener("click", (e) => {
  if (e.target === registerModal) closeRegisterModal();
});

async function submitToGoogleSheets(payload) {
  if (!INTEGRATION_CONFIG.googleSheetsUrl) return { skipped: true };
  await fetch(INTEGRATION_CONFIG.googleSheetsUrl, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload)
  });
  return { ok: true };
}

async function submitToWeb3Forms(payload) {
  if (!INTEGRATION_CONFIG.web3formsKey) return { skipped: true };
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: INTEGRATION_CONFIG.web3formsKey,
      subject: `New researchsite Registration: ${payload.name} (${payload.track})`,
      from_name: "researchsite Enrollment",
      ...payload
    })
  });
  return res.json();
}

registrationForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const college = document.getElementById("regCollege").value.trim();
  const stage = document.getElementById("regStage").value;
  const interest = document.getElementById("regInterest").value.trim();
  const phone = document.getElementById("regPhone").value.trim();
  const track = regTrack.value;
  const fee = INTEGRATION_CONFIG.trackFees[track] || "₹199 INR";
  const isFreePlan = track === "Beginner | Explore & Discover";
  const podNumber = Math.floor(10 + Math.random() * 25);

  const payload = {
    timestamp: new Date().toISOString(),
    name,
    email,
    phone,
    college,
    stage,
    track,
    fee,
    interest,
    podPreview: `Research Pod #${podNumber}`
  };

  regSubmitBtn.disabled = true;
  regSubmitBtn.textContent = "Saving registration...";

  try {
    const existing = JSON.parse(localStorage.getItem("researchsite_submissions") || "[]");
    existing.push(payload);
    localStorage.setItem("researchsite_submissions", JSON.stringify(existing));
  } catch {
    // Ignore storage quota errors
  }

  const [sheetsResult, emailResult] = await Promise.allSettled([
    submitToGoogleSheets(payload),
    submitToWeb3Forms(payload)
  ]);

  const anyLiveBackend =
    (sheetsResult.status === "fulfilled" && !sheetsResult.value.skipped) ||
    (emailResult.status === "fulfilled" && !emailResult.value.skipped);

  regStatusTag.textContent = anyLiveBackend ? "REGISTRATION SAVED" : "DEMO PREVIEW (ADD KEYS IN APP.JS)";
  successSummary.textContent = `Thank you, ${name} (${college}). Your ${track} (${fee}) registration is recorded.`;
  podTicket.innerHTML = `
    <strong>Assigned Pod Preview:</strong> Research Pod #${podNumber} (${stage})<br/>
    <strong>Track:</strong> ${track} (${fee})<br/>
    <strong>WhatsApp:</strong> ${phone}<br/>
    <strong>Focus Area:</strong> ${interest}<br/>
    <strong>Format:</strong> 7-Day Live Google Meet + 3-Month Recording Access
  `;

  const payUrl = INTEGRATION_CONFIG.paymentLinks[track];
  if (payUrl) {
    proceedPaymentBtn.href = payUrl;
    proceedPaymentBtn.textContent = `Proceed to Payment (${fee})`;
    proceedPaymentBtn.hidden = false;
  } else {
    proceedPaymentBtn.hidden = true;
  }

  if (isFreePlan) {
    upiBox.hidden = true;
    const waMessage = encodeURIComponent(
      `Hello researchsite Team, I just registered for ${track} (Free).\n` +
      `Name: ${name}\nEmail: ${email}\nCollege: ${college}\nInterest: ${interest}`
    );
    whatsappConfirmBtn.href = `https://wa.me/${INTEGRATION_CONFIG.whatsappNumber}?text=${waMessage}`;
    whatsappConfirmBtn.textContent = "Confirm Free Registration on WhatsApp";
  } else {
    upiBox.hidden = false;
    upiAmountText.textContent = fee;
    const waMessage = encodeURIComponent(
      `Hello researchsite Team, I just registered for PROTO-LAB 2027.\n` +
      `Name: ${name}\nEmail: ${email}\nCollege: ${college}\nTrack: ${track} (${fee})\n` +
      `I am attaching my UPI payment screenshot.`
    );
    whatsappConfirmBtn.href = `https://wa.me/${INTEGRATION_CONFIG.whatsappNumber}?text=${waMessage}`;
    whatsappConfirmBtn.textContent = "Send Payment Screenshot on WhatsApp";
  }

  regSubmitBtn.disabled = false;
  regSubmitBtn.textContent = "Submit & Continue to Payment";
  registerFormView.hidden = true;
  registerSuccessView.hidden = false;
});
