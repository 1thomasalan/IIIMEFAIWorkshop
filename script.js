/* ===========================================
   III MEF AI Workshop Sandbox — script.js
   No dependencies. Vanilla JS only.
   =========================================== */

/* -------------------------------------------
   TAKEAWAY RANDOMIZER
   ------------------------------------------- */

var takeaways = [
  {
    text: "Start with the operational problem, preserve legitimate constraints, and remain open to the safest tool that improves the outcome.",
    source: "Workshop Context"
  },
  {
    text: "A new tool does not create a capability by itself. Doctrine, Organization, Training, Materiel, Leadership & Education, Personnel, Facilities, and Policy must all move together.",
    source: "DOTMLPF-P for Business"
  },
  {
    text: "Provide plenty of context in every prompt \u2014 the goal, audience, constraints, examples, and definition of done.",
    source: "Essential AI Terms"
  },
  {
    text: "Always verify outputs. Fluent wording is not evidence. Check facts, calculations, citations, and code against primary sources.",
    source: "Essential AI Terms"
  },
  {
    text: "Context rot: reliability degrades as conversations grow long, even before the context window overflows. Restate goals periodically.",
    source: "Workshop Context"
  },
  {
    text: "When engaging skeptics, begin with their mission and pain \u2014 not a defense of AI. Ask what they would improve if AI were not part of the conversation.",
    source: "Workshop Context"
  },
  {
    text: "Orchestration means routing tasks to the right model, tool, or agent \u2014 balancing speed, cost, quality, privacy, and human oversight.",
    source: "AI Model Orchestration"
  },
  {
    text: "Embeddings find what is similar. Graphs show what connects. Ontology defines what things are and what their relationships mean.",
    source: "Ontology, Graphs & Embeddings"
  },
  {
    text: "Use the seven diagnostic questions before naming a technology: Where are we losing time? Decisions delayed? Manual reconciliation? Cognitive overload? Repeated work? Lack of visibility? Existing tools sufficient?",
    source: "Workshop Context"
  },
  {
    text: "Prompt engineering is not magic words \u2014 it is giving an AI enough context, a clear job, useful constraints, and a defined format.",
    source: "Prompt Engineering for Beginners"
  },
  {
    text: "Ask permission to explore, not permission to deploy. A paper exercise or sandbox prototype is not an operational commitment.",
    source: "Workshop Context"
  },
  {
    text: "AI changes network traffic patterns. Instead of bringing data to the AI, bring the AI to the data when possible.",
    source: "Data Fabric & Distributed AI"
  },
  {
    text: "Design human-machine teams deliberately with clear roles, boundaries, verification, fallback procedures, and continuous learning.",
    source: "White Sun War Research Brief"
  },
  {
    text: "Innovation is curiosity, skepticism, imagination, discipline, and humility \u2014 not enthusiasm for new technology.",
    source: "Innovative Mindset & Responsible Discovery"
  },
  {
    text: "Instead of the largest model for every task, use orchestration to match the right model to the right work at the right time.",
    source: "AI Model Orchestration"
  }
];

var btn = document.getElementById("takeaway-btn");
var textEl = document.getElementById("takeaway-text");
var sourceEl = document.getElementById("takeaway-source");
var lastIndex = -1;

function showTakeaway(index) {
  var t = takeaways[index];
  textEl.textContent = t.text;
  sourceEl.textContent = "\u2014 " + t.source;
  lastIndex = index;
}

// Show a random takeaway on load
showTakeaway(Math.floor(Math.random() * takeaways.length));

btn.addEventListener("click", function () {
  var index;
  do {
    index = Math.floor(Math.random() * takeaways.length);
  } while (index === lastIndex && takeaways.length > 1);
  showTakeaway(index);
  btn.textContent = "Next Takeaway";
});


/* -------------------------------------------
   TERMINOLOGY SEARCH / FILTER
   ------------------------------------------- */

var searchInput = document.getElementById("term-search");
var termList = document.getElementById("term-list");
var noResults = document.getElementById("no-results");

var termPairs = [];
var allDt = termList.querySelectorAll("dt");
for (var i = 0; i < allDt.length; i++) {
  termPairs.push({
    dt: allDt[i],
    dd: allDt[i].nextElementSibling
  });
}

searchInput.addEventListener("input", function () {
  var query = searchInput.value.toLowerCase().trim();
  var visibleCount = 0;

  for (var j = 0; j < termPairs.length; j++) {
    var pair = termPairs[j];
    var searchText = (pair.dt.getAttribute("data-search") || "") + " " + pair.dt.textContent + " " + pair.dd.textContent;
    var matches = query === "" || searchText.toLowerCase().indexOf(query) !== -1;

    if (matches) {
      pair.dt.classList.remove("hidden");
      pair.dd.classList.remove("hidden");
      visibleCount++;
    } else {
      pair.dt.classList.add("hidden");
      pair.dd.classList.add("hidden");
    }
  }

  noResults.hidden = visibleCount > 0;
});


/* -------------------------------------------
   MOBILE NAV TOGGLE
   ------------------------------------------- */

var navToggle = document.getElementById("nav-toggle");
var navLinks = document.getElementById("nav-links");

navToggle.addEventListener("click", function () {
  var isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", isOpen);
  navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

var navAnchors = navLinks.querySelectorAll("a");
for (var k = 0; k < navAnchors.length; k++) {
  navAnchors[k].addEventListener("click", function () {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  });
}


/* -------------------------------------------
   ACTIVE NAV HIGHLIGHT ON SCROLL
   ------------------------------------------- */

var sections = document.querySelectorAll("header[id], main section[id]");

function highlightNav() {
  var scrollY = window.scrollY + 60;
  var currentId = "";

  for (var m = 0; m < sections.length; m++) {
    if (sections[m].offsetTop <= scrollY) {
      currentId = sections[m].getAttribute("id");
    }
  }

  for (var n = 0; n < navAnchors.length; n++) {
    if (navAnchors[n].getAttribute("href") === "#" + currentId) {
      navAnchors[n].classList.add("active");
    } else {
      navAnchors[n].classList.remove("active");
    }
  }
}

window.addEventListener("scroll", highlightNav);
highlightNav();


/* -------------------------------------------
   BACK TO TOP BUTTON
   ------------------------------------------- */

var backToTop = document.querySelector(".back-to-top");

function toggleBackToTop() {
  if (window.scrollY > 400) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }
}

window.addEventListener("scroll", toggleBackToTop);
toggleBackToTop();


/* -------------------------------------------
   THEME TOGGLE
   ------------------------------------------- */

var themeToggle = document.getElementById("theme-toggle");

function getTheme() {
  return document.documentElement.getAttribute("data-theme") || "dark";
}

function applyThemeLabel(theme) {
  var label = theme === "light" ? "Switch to dark mode" : "Switch to light mode";
  themeToggle.setAttribute("aria-label", label);
  themeToggle.setAttribute("title", label);
}

// Set label on load (theme already applied by inline script)
applyThemeLabel(getTheme());

themeToggle.addEventListener("click", function () {
  var current = getTheme();
  var next = current === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  applyThemeLabel(next);
});


/* -------------------------------------------
   CLIPBOARD COPY (TAKEAWAY)
   ------------------------------------------- */

var copyBtn = document.getElementById("copy-btn");
var copyStatus = document.getElementById("copy-status");

function copyToClipboard(text, statusEl) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  // Fallback: hidden textarea
  var ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.left = "-9999px";
  document.body.appendChild(ta);
  ta.select();
  document.execCommand("copy");
  document.body.removeChild(ta);
  return Promise.resolve();
}

function flashCopied(btnEl, statusEl, msg) {
  btnEl.classList.add("copied");
  statusEl.textContent = msg || "Copied!";
  setTimeout(function () {
    btnEl.classList.remove("copied");
    statusEl.textContent = "";
  }, 2000);
}

copyBtn.addEventListener("click", function () {
  var text = textEl.textContent;
  var source = sourceEl.textContent;
  var full = text + "\n\n" + source;

  copyToClipboard(full, copyStatus).then(function () {
    flashCopied(copyBtn, copyStatus, "Takeaway copied!");
  });
});


/* -------------------------------------------
   AI USE CASE BUILDER
   ------------------------------------------- */

var STORAGE_KEY = "ai-workshop-builder";

// DOM references
var builderSteps = document.querySelectorAll(".builder-step");
var progressFill = document.getElementById("progress-fill");
var progressLabel = document.getElementById("progress-label");
var progressSteps = document.querySelectorAll(".progress-step");
var prevBtn = document.getElementById("builder-prev");
var nextBtn = document.getElementById("builder-next");
var briefContent = document.getElementById("brief-content");
var briefCopyBtn = document.getElementById("brief-copy");
var briefResetBtn = document.getElementById("brief-reset");
var briefCopyStatus = document.getElementById("brief-copy-status");

var stepTitles = [
  "Strategic Outcome",
  "Operational Friction",
  "Problem Statement",
  "AI Use Case",
  "Measurable Impacts"
];

var stepFields = ["step1", "step2", "step3", "step4", "step5"];

var currentStep = 0;

// Load saved data from localStorage
function loadBuilder() {
  try {
    var saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && saved.values) {
      for (var i = 0; i < stepFields.length; i++) {
        var el = document.getElementById(stepFields[i]);
        if (el && saved.values[i]) el.value = saved.values[i];
      }
      if (typeof saved.step === "number" && saved.step >= 0 && saved.step < 5) {
        currentStep = saved.step;
      }
    }
  } catch (e) { /* ignore */ }
}

// Save data to localStorage
function saveBuilder() {
  var values = [];
  for (var i = 0; i < stepFields.length; i++) {
    values.push(document.getElementById(stepFields[i]).value);
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ step: currentStep, values: values }));
  } catch (e) { /* ignore */ }
}

// Update the UI to show the current step
function renderStep() {
  // Show/hide step panels
  for (var i = 0; i < builderSteps.length; i++) {
    builderSteps[i].classList.toggle("active", i === currentStep);
  }

  // Update progress bar
  var pct = ((currentStep + 1) / 5) * 100;
  progressFill.style.width = pct + "%";
  progressLabel.textContent = "Step " + (currentStep + 1) + " of 5: " + stepTitles[currentStep];

  // Update progress step indicators
  for (var j = 0; j < progressSteps.length; j++) {
    progressSteps[j].classList.remove("active", "done");
    if (j < currentStep) {
      progressSteps[j].classList.add("done");
    } else if (j === currentStep) {
      progressSteps[j].classList.add("active");
    }
  }

  // Update ARIA
  var progressbar = document.querySelector(".builder-progress");
  progressbar.setAttribute("aria-valuenow", currentStep + 1);
  progressbar.setAttribute("aria-label", "Step " + (currentStep + 1) + " of 5: " + stepTitles[currentStep]);

  // Update nav buttons
  prevBtn.disabled = currentStep === 0;
  // Preserve the SVG icon inside the button
  var arrowRight = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="6,2 12,8 6,14"/></svg>';
  nextBtn.innerHTML = (currentStep === 4 ? "Finish" : "Next") + " " + arrowRight;

  // Rebuild the brief preview
  updateBrief();
  saveBuilder();
}

// Build the live Use Case Brief from all steps
function updateBrief() {
  var vals = [];
  for (var i = 0; i < stepFields.length; i++) {
    vals.push(document.getElementById(stepFields[i]).value.trim());
  }

  var hasContent = vals.some(function (v) { return v.length > 0; });

  if (!hasContent) {
    briefContent.innerHTML = '<p class="brief-placeholder">Complete the steps above to generate your brief.</p>';
    briefCopyBtn.disabled = true;
    return;
  }

  var fields = [
    { label: "Strategic Outcome", value: vals[0] || "(not yet entered)" },
    { label: "Operational Friction", value: vals[1] || "(not yet entered)" },
    { label: "Problem Statement", value: vals[2] || "(not yet entered)" },
    { label: "AI Use Case", value: vals[3] || "(not yet entered)" },
    { label: "Measurable Impacts", value: vals[4] || "(not yet entered)" }
  ];

  var html = "";
  for (var j = 0; j < fields.length; j++) {
    html += '<div class="brief-field">';
    html += '<div class="brief-field-label">' + fields[j].label + '</div>';
    html += '<div class="brief-field-value">' + escapeHtml(fields[j].value) + '</div>';
    html += '</div>';
  }

  briefContent.innerHTML = html;
  briefCopyBtn.disabled = false;
}

function escapeHtml(str) {
  var div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

// Navigation
prevBtn.addEventListener("click", function () {
  if (currentStep > 0) {
    currentStep--;
    renderStep();
    builderSteps[currentStep].querySelector("textarea").focus();
  }
});

nextBtn.addEventListener("click", function () {
  if (currentStep < 4) {
    currentStep++;
    renderStep();
    builderSteps[currentStep].querySelector("textarea").focus();
  } else {
    // On last step, just update brief (already live)
    renderStep();
  }
});

// Update brief on every keystroke
for (var s = 0; s < stepFields.length; s++) {
  document.getElementById(stepFields[s]).addEventListener("input", function () {
    updateBrief();
    saveBuilder();
  });
}

// Copy the full brief
briefCopyBtn.addEventListener("click", function () {
  var text = "AI USE CASE BRIEF\n";
  text += "==================\n\n";

  var labels = ["Strategic Outcome", "Operational Friction", "Problem Statement", "AI Use Case", "Measurable Impacts"];
  for (var i = 0; i < stepFields.length; i++) {
    var val = document.getElementById(stepFields[i]).value.trim() || "(not yet entered)";
    text += labels[i] + ":\n" + val + "\n\n";
  }

  text += "\u2014 Generated from the III MEF AI Workshop Sandbox";

  copyToClipboard(text, briefCopyStatus).then(function () {
    flashCopied(briefCopyBtn, briefCopyStatus, "Brief copied!");
  });
});

// Reset
briefResetBtn.addEventListener("click", function () {
  if (!confirm("Clear all fields and start over?")) return;
  for (var i = 0; i < stepFields.length; i++) {
    document.getElementById(stepFields[i]).value = "";
  }
  currentStep = 0;
  renderStep();
  builderSteps[0].querySelector("textarea").focus();
  briefCopyStatus.textContent = "Builder reset.";
  setTimeout(function () { briefCopyStatus.textContent = ""; }, 2000);
});

// Initialize
loadBuilder();
renderStep();
