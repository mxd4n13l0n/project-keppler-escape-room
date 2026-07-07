// ============================================================
// LÓGICA DEL ESCAPE ROOM
// ============================================================
// No existe un orden fijo para desbloquear los 12 fragmentos.
// El estado guarda el orden en que el usuario los va descubriendo
// (state.unlockedOrder), y la navegación se construye a partir de eso:
// los fragmentos bloqueados se muestran todos igual ("********"),
// sin revelar cuál corresponde a cuál.
// ============================================================

const STORAGE_KEY = "escapeRoomProgress";

let state = loadProgress();
let currentStepId = null;

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) throw new Error("no progress");
    const parsed = JSON.parse(raw);
    return {
      unlockedOrder: Array.isArray(parsed.unlockedOrder) ? parsed.unlockedOrder : [],
      finalUnlocked: !!parsed.finalUnlocked,
      landingSeen: !!parsed.landingSeen
    };
  } catch {
    return { unlockedOrder: [], finalUnlocked: false, landingSeen: false };
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function normalize(value, caseSensitive) {
  const trimmed = value.trim();
  return caseSensitive ? trimmed : trimmed.toLowerCase();
}

function isStepUnlocked(stepId) {
  return state.unlockedOrder.includes(stepId);
}

function unlockedCount() {
  return state.unlockedOrder.length;
}

function allStepsUnlocked() {
  return unlockedCount() === STEPS.length;
}

function discoveryIndex(stepId) {
  return state.unlockedOrder.indexOf(stepId) + 1;
}

// ---------- Render ----------

function renderProgressLabel() {
  const label = document.getElementById("progress-label");
  label.textContent = `[ ${unlockedCount()} / ${STEPS.length} fragmentos desbloqueados ]`;
}

function renderNav() {
  const nav = document.getElementById("steps-nav");
  nav.innerHTML = "";

  // Fragmentos desbloqueados, en el orden en que se fueron descubriendo.
  state.unlockedOrder.forEach((stepId, index) => {
    const btn = document.createElement("button");
    btn.className = "er-nav-item" + (stepId === currentStepId ? " active" : "");
    btn.innerHTML = `
      <span>fragmento_${String(index + 1).padStart(2, "0")}</span>
      <span class="status-unlocked">[UNLOCKED]</span>
    `;
    btn.addEventListener("click", () => selectStep(stepId));
    nav.appendChild(btn);
  });

  // Fragmentos aún no descubiertos: todos idénticos, sin revelar identidad ni orden.
  const lockedCount = STEPS.length - state.unlockedOrder.length;
  for (let i = 0; i < lockedCount; i++) {
    const placeholder = document.createElement("div");
    placeholder.className = "er-nav-item er-nav-locked";
    placeholder.innerHTML = `
      <span>********</span>
      <span class="status-locked">[BLOQUEADO]</span>
    `;
    nav.appendChild(placeholder);
  }
}

function renderContent() {
  const content = document.getElementById("content-area");
  const step = STEPS.find((s) => s.id === currentStepId);

  if (!step || !isStepUnlocked(step.id)) {
    currentStepId = null;
    content.innerHTML = `<p class="er-placeholder">&gt; Introduce una contraseña arriba o selecciona un fragmento ya desbloqueado_</p>`;
    return;
  }

  content.innerHTML = `
    <h2>&gt; fragmento_${String(discoveryIndex(step.id)).padStart(2, "0")}</h2>
    <p class="er-passage">${step.passage}</p>
    <p class="er-hint">${step.hint}</p>
  `;
}

function renderFinalSection() {
  const section = document.getElementById("final-section");

  if (!allStepsUnlocked()) {
    section.classList.add("hidden");
    return;
  }

  section.classList.remove("hidden");

  const lockView = document.getElementById("final-lock-view");
  const vigenereModule = document.getElementById("vigenere-module");

  if (state.finalUnlocked) {
    lockView.classList.add("hidden");
    vigenereModule.classList.remove("hidden");
    setupVigenereModule();
  } else {
    lockView.classList.remove("hidden");
    vigenereModule.classList.add("hidden");
  }
}

function renderLanding() {
  const landing = document.getElementById("landing-screen");
  const app = document.getElementById("app-content");

  if (state.landingSeen) {
    landing.classList.add("hidden");
    app.classList.remove("hidden");
    return;
  }

  landing.classList.remove("hidden");
  app.classList.add("hidden");
  resetStartButtonVisual();
}

function renderAll() {
  renderLanding();
  renderProgressLabel();
  renderNav();
  renderContent();
  renderFinalSection();
}

// ---------- Acciones ----------

function selectStep(stepId) {
  currentStepId = stepId;
  renderNav();
  renderContent();
}

function setupGlobalUnlockForm() {
  const form = document.getElementById("global-unlock-form");
  const input = document.getElementById("global-password-input");
  const error = document.getElementById("global-unlock-error");
  const success = document.getElementById("global-unlock-success");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    error.classList.add("hidden");
    success.classList.add("hidden");

    const match = STEPS.find(
      (step) =>
        !isStepUnlocked(step.id) &&
        normalize(input.value, step.caseSensitive) === normalize(step.password, step.caseSensitive)
    );

    if (match) {
      state.unlockedOrder.push(match.id);
      saveProgress();
      currentStepId = match.id;
      input.value = "";
      success.classList.remove("hidden");
      renderAll();
    } else {
      error.classList.remove("hidden");
    }
  });
}

function setupFinalForm() {
  const form = document.getElementById("final-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("final-input");
    const error = document.getElementById("final-error");
    const attempt = normalize(input.value, FINAL_KEY.caseSensitive);
    const expected = normalize(FINAL_KEY.password, FINAL_KEY.caseSensitive);

    if (attempt === expected) {
      state.finalUnlocked = true;
      saveProgress();
      renderFinalSection();
    } else {
      error.classList.remove("hidden");
    }
  });
}

function setupVigenereModule() {
  const cipherBox = document.getElementById("vigenere-cipher");
  const keyInput = document.getElementById("vigenere-key");
  const outputBox = document.getElementById("vigenere-output");

  cipherBox.value = VIGENERE_CIPHER_DEFAULT_TEXT;
  keyInput.value = FINAL_KEY.password;

  const update = () => {
    outputBox.value = vigenereDecode(cipherBox.value, keyInput.value);
  };

  cipherBox.removeEventListener("input", update);
  cipherBox.addEventListener("input", update);
  update();
}

function setupReset() {
  document.getElementById("reset-btn").addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    state = { unlockedOrder: [], finalUnlocked: false, landingSeen: false };
    currentStepId = null;
    renderAll();
  });
}

// ---------- Landing: botón "mantén presionado 5 segundos" ----------

function resetStartButtonVisual() {
  const fill = document.getElementById("hold-bar-fill");
  if (!fill) return;
  fill.classList.add("no-transition");
  fill.classList.remove("charging");
  void fill.offsetWidth; // fuerza reflow para que el próximo "charging" sí anime desde 0
  fill.classList.remove("no-transition");
}

function setupStartButton() {
  const btn = document.getElementById("start-btn");
  const fill = document.getElementById("hold-bar-fill");

  function completeHold(e) {
    if (e.propertyName !== "width" || state.landingSeen) return;
    state.landingSeen = true;
    saveProgress();
    renderLanding();
  }

  function startCharging(e) {
    e.preventDefault();
    if (state.landingSeen) return;
    btn.classList.add("pressed");
    fill.classList.remove("no-transition");
    void fill.offsetWidth;
    fill.classList.add("charging");
  }

  function cancelCharging() {
    btn.classList.remove("pressed");
    if (state.landingSeen) return;
    resetStartButtonVisual();
  }

  fill.addEventListener("transitionend", completeHold);
  btn.addEventListener("pointerdown", startCharging);
  ["pointerup", "pointerleave", "pointercancel"].forEach((evt) =>
    btn.addEventListener(evt, cancelCharging)
  );
}

// ---------- Init ----------

setupGlobalUnlockForm();
setupFinalForm();
setupReset();
setupStartButton();
renderAll();
