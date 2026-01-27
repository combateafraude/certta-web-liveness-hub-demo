// ============================================================================
// UI Elements
// ============================================================================

const statusDiv = document.getElementById("status");
const initBtn = document.getElementById("initBtn");
const runBtn = document.getElementById("runBtn");
const disposeBtn = document.getElementById("disposeBtn");

// ============================================================================
// UI Helpers
// ============================================================================

function setStatus(message) {
  statusDiv.textContent = message;
}

function updateButtons(init = false, run = false, dispose = false) {
  initBtn.disabled = !init;
  runBtn.disabled = !run;
  disposeBtn.disabled = !dispose;
}

export { initBtn, runBtn, disposeBtn, setStatus, updateButtons };
