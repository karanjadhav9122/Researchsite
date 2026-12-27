// ============================================================
// INTEGRATION CONFIG (Replace placeholders with your live keys)
// See SETUP_GUIDE.md for 2-minute setup instructions.
// ============================================================
const INTEGRATION_CONFIG = {
  // Contact & UPI details
  supportEmail: "krushna.0208@gmail.com",
  whatsappNumber: "918767160795", // +91 87671 60795
  upiNumber: "8767160795",

  // 1. Google Sheets (Apps Script Web App URL)
  googleSheetsUrl: "",

  // 2. Web3Forms Email Notification (https://web3forms.com - link to krushna.0208@gmail.com)
  web3formsKey: "",

  // 3. Optional Razorpay / Payment Gateway Links
  paymentLinks: {
    "Core Track": "",
    "Studio Track": ""
  }
};

// 7-Day Curriculum Data
const CURRICULUM_DAYS = {
  1: {
    code: "DAY 01 · LIVE SESSION",
    title: "From Clinical Curiosity to a Structured Question",
    badges: ["Core & Studio", "PICO / PECO", "FINER Check"],
    points: [
      "Identify answerable clinical and public health gaps from everyday ward or classroom observations.",
      "Deconstruct ideas using PICO (Population, Intervention, Comparison, Outcome) and PECO.",
      "Run the FINER feasibility & novelty audit before investing weeks into literature."
    ],
    deliverable: "1-paragraph topic pitch + 2 FINER-validated PICO questions shared with your Research Pod."
  },
  2: {
    code: "DAY 02 · LIVE SESSION",
    title: "PubMed, MeSH Terms & Boolean Search Architecture",
    badges: ["Core & Studio", "PubMed", "Google Scholar"],
    points: [
      "Build reproducible search strings with AND, OR, NOT, truncation, and quotation operators.",
      "Use Medical Subject Headings (MeSH) to avoid missing key indexed studies.",
      "Set up citation managers and responsible AI summarization guardrails."
    ],
    deliverable: "Documented PubMed search string + exported list of 10–15 screened abstracts."
  },
  3: {
    code: "DAY 03 · LIVE SESSION",
    title: "Critical Reading & Literature Evidence Matrix",
    badges: ["Core & Studio", "Evidence Matrix", "Gap Analysis"],
    points: [
      "Skim IMRaD papers efficiently to extract study design, sample size, limitations, and bias.",
      "Organize findings into a structured Evidence Matrix spreadsheet.",
      "Articulate the exact knowledge gap your protocol will address."
    ],
    deliverable: "Completed 8-paper Evidence Matrix + 150-word Background & Rationale draft."
  },
  4: {
    code: "DAY 04 · LIVE SESSION",
    title: "Study Design, Objectives & Operational Variables",
    badges: ["Core & Studio", "Studio Deep-Dive", "Methodology"],
    points: [
      "Match your question to the right design: Cross-sectional, Case-Control, Cohort, or Audit.",
      "Write measurable Primary and Secondary Objectives.",
      "Studio Track: Define operational variables, inclusion/exclusion criteria, and data instruments."
    ],
    deliverable: "Study Design Blueprint + Variable Operationalization Table."
  },
  5: {
    code: "DAY 05 · LIVE SESSION",
    title: "Sampling, Sample Size Logic, Bias & Ethics",
    badges: ["Studio Track Focus", "Biostatistics", "Ethics Prep"],
    points: [
      "Compare probability vs. non-probability sampling for student-led studies.",
      "Walk through practical sample size estimation and preliminary statistical test selection.",
      "Address selection bias, confounding, informed consent, and institutional ethics checklists."
    ],
    deliverable: "Sampling & Ethics Readiness Section + Statistical Analysis Plan."
  },
  6: {
    code: "DAY 06 · WORKSHOP",
    title: "Full Proposal & Protocol Assembly",
    badges: ["Core & Studio", "Formatting", "Citations"],
    points: [
      "Merge your rationale, objectives, methodology, timeline, and Vancouver/APA references.",
      "Eliminate vague phrasing and align every objective with a corresponding outcome measure.",
      "Prepare a clean, submission-ready PDF/Docx protocol."
    ],
    deliverable: "Complete Draft Research Proposal / Protocol submitted for Pod Editorial Review."
  },
  7: {
    code: "DAY 07 · CAPSTONE",
    title: "Scientific Editorial Review & Mock Defense",
    badges: ["Core & Studio", "Peer Review", "Certifications"],
    points: [
      "Conduct structured peer-review critiques on fellow Research Pod protocols.",
      "Present a 3-minute protocol pitch and respond to methodological Q&A.",
      "Finalize revisions to unlock your Participation, Proposal, and Editorial Review certificates."
    ],
    deliverable: "Final Revised Protocol + Peer Editorial Review Scorecard."
  }
};

// Render Day Details
const dayTabs = document.querySelectorAll(".day-tab");
const dayPanel = document.getElementById("dayDetailPanel");

function renderDay(dayNum) {
  const data = CURRICULUM_DAYS[dayNum];
  if (!data || !dayPanel) return;

  dayPanel.innerHTML = `
    <span class="mono-tag">${data.code}</span>
    <h3>${data.title}</h3>
    <div class="day-meta">
      ${data.badges.map((b) => `<span class="meta-pill">${b}</span>`).join("")}
    </div>
    <ul class="day-points">
      ${data.points.map((p) => `<li>${p}</li>`).join("")}
    </ul>
    <div class="deliverable-box">
      <strong>Hands-On Deliverable</strong>
      <span>${data.deliverable}</span>
    </div>
  `;
}

dayTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    dayTabs.forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    renderDay(tab.dataset.day);
  });
});

renderDay(1);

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
  // mode: "no-cors" allows Apps Script Web App posts from static sites without CORS preflight errors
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
  const fee = track === "Studio Track" ? "₹399 INR" : "₹249 INR";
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

  // Save a local browser backup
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

  upiAmountText.textContent = fee;
  const waMessage = encodeURIComponent(
    `Hello researchsite Team, I just registered for PROTO-LAB 2027.\n` +
    `Name: ${name}\nEmail: ${email}\nCollege: ${college}\nTrack: ${track} (${fee})\n` +
    `I am attaching my UPI payment screenshot.`
  );
  whatsappConfirmBtn.href = `https://wa.me/${INTEGRATION_CONFIG.whatsappNumber}?text=${waMessage}`;

  regSubmitBtn.disabled = false;
  regSubmitBtn.textContent = "Submit & Continue to Payment";
  registerFormView.hidden = true;
  registerSuccessView.hidden = false;
});
