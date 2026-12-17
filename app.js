// MindBody Map - app.js (Stage 1 + usage log)

const SCREEN_ORDER = ["welcome", "pre", "scenario", "body", "appraisal", "emotion", "arousal", "brain", "action", "summary"];

// Everything the user chooses is kept here while the page is open.
const state = {
  group: null,
  code: "",
  scenarioId: null,
  scenarioTitle: ""
};

// ---- Usage log: sends one small row to your Google Form ----
function logEvent(eventName) {
  const cfg = CONTENT.logForm;
  if (!cfg || !cfg.url) {
    console.log("Usage log not set up yet, skipped:", eventName);
    return;
  }
  const body = new URLSearchParams();
  body.append(cfg.fields.code, state.code);
  body.append(cfg.fields.group, state.group || "");
  body.append(cfg.fields.scenario, state.scenarioId || "");
  body.append(cfg.fields.event, eventName);

  // no-cors: the browser sends the data but can't read the reply. That is fine.
  fetch(cfg.url, { method: "POST", mode: "no-cors", body: body })
    .catch(function (err) { console.warn("Log failed:", err); });
}

// Show one screen and hide all the others.
function showScreen(id) {
  const target = document.getElementById("screen-" + id);
  if (!target) {
    console.error("Screen not found:", id);
    return;
  }
  document.querySelectorAll(".screen").forEach(function (s) {
    s.hidden = (s !== target);
  });

  const index = SCREEN_ORDER.indexOf(id);
  const percent = Math.round((index / (SCREEN_ORDER.length - 1)) * 100);
  document.getElementById("progressBar").style.width = percent + "%";
  document.getElementById("stepLabel").textContent = "Step " + (index + 1) + " of " + SCREEN_ORDER.length;

  const heading = target.querySelector("h2");
  if (heading) { heading.focus(); }
  window.scrollTo(0, 0);
}

// Any button with data-goto="screenName" simply navigates there.
document.querySelectorAll("[data-goto]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    showScreen(btn.dataset.goto);
  });
});

// ---- Welcome screen ----
document.getElementById("startBtn").addEventListener("click", function () {
  const errorEl = document.getElementById("welcomeError");
  const consent = document.getElementById("consentBox").checked;
  const code = document.getElementById("codeInput").value.trim();
  const groupInput = document.querySelector('input[name="group"]:checked');

  if (!consent) { errorEl.textContent = "Please tick the box to agree to take part."; return; }
  if (!code) { errorEl.textContent = "Please enter your participant code."; return; }
  if (!groupInput) { errorEl.textContent = "Please choose the group that describes you best."; return; }

  errorEl.textContent = "";
  state.code = code;
  state.group = groupInput.value;

  document.getElementById("codeShow").textContent = code;
  setupPreFormLink();
  logEvent("started");
  showScreen("pre");
});

// ---- Before-ratings screen ----
function setupPreFormLink() {
  const link = document.getElementById("preFormLink");
  if (CONTENT.preFormUrl) {
    link.href = CONTENT.preFormUrl;
    link.textContent = "Open the before-ratings form";
    link.classList.remove("disabled");
  } else {
    link.removeAttribute("href");
    link.textContent = "Before-ratings form (link not added yet)";
    link.classList.add("disabled");
  }
}

document.getElementById("preContinue").addEventListener("click", function () {
  renderScenarios();
  showScreen("scenario");
});

// ---- Scenario screen ----
function renderScenarios() {
  const list = document.getElementById("scenarioList");
  const continueBtn = document.getElementById("scenarioContinue");
  list.innerHTML = "";
  state.scenarioId = null;
  state.scenarioTitle = "";
  continueBtn.disabled = true;

  const group = CONTENT.groups[state.group];
  group.scenarios.forEach(function (sc) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "card";
    card.setAttribute("aria-pressed", "false");

    const title = document.createElement("strong");
    title.textContent = sc.title;
    const text = document.createElement("span");
    text.textContent = sc.text;
    card.appendChild(title);
    card.appendChild(text);

    card.addEventListener("click", function () {
      list.querySelectorAll(".card").forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
      card.setAttribute("aria-pressed", "true");
      state.scenarioId = sc.id;
      state.scenarioTitle = sc.text;
      continueBtn.disabled = false;
    });

    list.appendChild(card);
  });
}

document.getElementById("scenarioContinue").addEventListener("click", function () {
  document.getElementById("chosenScenario").textContent = state.scenarioTitle;
  logEvent("scenario_chosen");
  showScreen("body");
});

// Start on the welcome screen.
showScreen("welcome");