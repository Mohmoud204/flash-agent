"use strict";
// Flash side panel: chat with any OpenAI-compatible free model + approved browser
// control of the ACTIVE tab in the user's own Chrome. Every browser action runs
// ONLY when the user clicks its button (and, if the Ask toggle is on, confirms it).
// It never clicks or types on its own, and it cannot run without Chrome open.

function $(id) { return document.getElementById(id); }
function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

function storageGet(keys) {
  return new Promise(function (resolve) {
    chrome.storage.local.get(keys, function (items) { resolve(items || {}); });
  });
}
function storageSet(obj) {
  return new Promise(function (resolve) {
    chrome.storage.local.set(obj, function () { resolve(); });
  });
}

function getSettings() {
  return {
    baseUrl: ($("extBaseUrl").value || "").trim(),
    model: ($("extModel").value || "openai-fast").trim(),
    apiKey: ($("extApiKey").value || "").trim()
  };
}
function isKeylessBase(base) {
  var b = (base || "").toLowerCase();
  return b.indexOf("pollinations.ai") !== -1 || b.indexOf("localhost:20128") !== -1 || b.indexOf("127.0.0.1:20128") !== -1;
}
function updateSettingsStatus() {
  var s = getSettings();
  $("extSettingsStatus").textContent = s.apiKey
    ? "✅ Key saved locally. Model: " + s.model + " — " + s.baseUrl
    : (isKeylessBase(s.baseUrl)
      ? "✅ Keyless provider active: " + s.baseUrl + " — Model: " + s.model
      : "⚠️ No key saved — chat runs in offline demo mode (or pick the keyless Pollinations preset).");
}
async function loadSettings() {
  var items = await storageGet(["flash_settings", "flash_ask", "flash_controlMode"]);
  var s = items.flash_settings;
  if (s) {
    if (s.baseUrl) $("extBaseUrl").value = s.baseUrl;
    if (s.model) $("extModel").value = s.model;
    if (s.apiKey) $("extApiKey").value = s.apiKey;
  }
  $("extAskBeforeEdits").checked = items.flash_ask === undefined ? true : items.flash_ask !== false;
  setControlMode(items.flash_controlMode || "manual", true);
  updateSettingsStatus();
}
$("extSaveSettings").addEventListener("click", async function () {
  await storageSet({ flash_settings: getSettings() });
  updateSettingsStatus();
  log("Settings saved in this browser only (chrome.storage.local).");
});
$("extAskBeforeEdits").addEventListener("change", async function () {
  await storageSet({ flash_ask: $("extAskBeforeEdits").checked });
});
function setPreset(base, model, clearKey, note) {
  $("extBaseUrl").value = base;
  $("extModel").value = model;
  if (clearKey) $("extApiKey").value = "";
  updateSettingsStatus();
  log(note);
}
$("extPresetOmniRoute").addEventListener("click", function () {
  setPreset("http://localhost:20128/v1", "auto", false, "OmniRoute Local preset. Combos are defined in your own OmniRoute config; Flash sends the combo name as the model.");
});
$("extPresetOpenRouter").addEventListener("click", function () {
  setPreset("https://openrouter.ai/api/v1", "openrouter/free", false, "OpenRouter preset. Free key from openrouter.ai (no card). Fresh free account limits: 20 requests/min, 50/day.");
});
$("extPresetGemini").addEventListener("click", function () {
  setPreset("https://generativelanguage.googleapis.com/v1beta/openai", "gemini-2.5-flash", false, "Free Gemini preset. Key from AI Studio (no card). The app strips any trailing slash before adding /chat/completions.");
});
$("extPresetPollinations").addEventListener("click", function () {
  setPreset("https://text.pollinations.ai/v1", "openai-fast", true, "Pollinations preset: free keyless text, no signup — key field cleared. Anonymous tier: one request at a time per IP with ~45s between requests; the provider may train on prompts — do not send private data.");
});

// ---------- Chat ----------
function addMsg(role, content) {
  var d = document.createElement("div");
  d.className = "msg " + role;
  d.textContent = content;
  $("extMessages").appendChild(d);
  $("extMessages").scrollTop = $("extMessages").scrollHeight;
}
function demoAnswer(prompt) {
  return "⚠️ Offline Demo — this answer was generated locally, not by a model. Add a key in Settings (or use the keyless Pollinations preset) to chat with a real model.\n\n📌 Your request: " + prompt + "\n\n🧭 Suggested steps:\n1. State the end goal in one sentence.\n2. Split the work into 3 small parts.\n3. Do the first part, then review before continuing.";
}
async function callLLM(prompt) {
  var s = getSettings();
  var url = (s.baseUrl || "").replace(/\/$/, "") + "/chat/completions";
  var headers = { "Content-Type": "application/json" };
  if (s.apiKey) headers["Authorization"] = "Bearer " + s.apiKey;
  var res = await fetch(url, {
    method: "POST",
    headers: headers,
    body: JSON.stringify({
      model: s.model,
      messages: [
        { role: "system", content: "You are Flash, a helpful assistant." },
        { role: "user", content: prompt }
      ]
    })
  });
  if (!res.ok) throw new Error("HTTP " + res.status);
  var data = await res.json();
  var txt = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
  if (!txt) throw new Error("Empty response");
  return txt;
}
$("extSendBtn").addEventListener("click", async function () {
  var prompt = $("extMsgInput").value.trim();
  if (!prompt) return;
  addMsg("user", prompt);
  $("extMsgInput").value = "";
  var s = getSettings();
  if (!s.apiKey && !isKeylessBase(s.baseUrl)) {
    addMsg("assistant", demoAnswer(prompt));
    return;
  }
  try {
    addMsg("assistant", await callLLM(prompt));
  } catch (e) {
    addMsg("assistant", "❌ Model call failed (" + e.message + "). Check Base URL, key and model in Settings.\n\n" + demoAnswer(prompt));
  }
});

// ---------- Browser control (approved actions only) ----------
function log(text) {
  $("extLog").textContent = new Date().toLocaleTimeString() + " — " + text;
}
function askOn() {
  return $("extAskBeforeEdits").checked;
}

// ---------- Control mode (Auto / Manual) ----------
var extQueue = [];
var extQueueRunning = false;
var extQueueStop = false;
function getControlMode() {
  return (window.__flashControlMode === "auto" || window.__flashControlMode === "manual")
    ? window.__flashControlMode : "manual";
}
function controlModeDescText(mode) {
  return mode === "auto"
    ? "⚡ تحكم آلي: أزرار الأفعال تضيف إلى القائمة أدناه بدل التنفيذ فوراً، وزر «تنفيذ الكل» ينفذها بالترتيب مع فاصل قصير بين كل فعل. زر «إيقاف» يوقف التنفيذ."
    : "✋ تحكم يدوي: كل فعل يعمل فوراً عندما تضغط زره أنت — مع التأكيد الإضافي إذا كان زر «اسأل قبل التعديلات» مفعّلاً.";
}
function setControlMode(mode, skipSave) {
  if (mode !== "auto" && mode !== "manual") mode = "manual";
  window.__flashControlMode = mode;
  var a = $("extControlModeAuto"), m = $("extControlModeManual");
  if (a) a.classList.toggle("active", mode === "auto");
  if (m) m.classList.toggle("active", mode === "manual");
  var d = $("extControlModeDesc");
  if (d) d.textContent = controlModeDescText(mode);
  if (!skipSave) storageSet({ flash_controlMode: mode });
}
$("extControlModeAuto").addEventListener("click", function () { setControlMode("auto"); });
$("extControlModeManual").addEventListener("click", function () { setControlMode("manual"); });
function runBrowserAction(payload, label) {
  if (getControlMode() === "auto") {
    extQueue.push({ payload: payload, label: label, status: "pending" });
    renderQueue();
    log("📋 أُضيف إلى القائمة (" + extQueue.length + "): " + label + "\nاضغط «▶ تنفيذ الكل» لتنفيذ الأفعال المتراكمة بالترتيب.");
    return;
  }
  if (askOn()) {
    if (!confirm("Flash will do this in the ACTIVE tab:\n" + label + "\n\nAllow?")) {
      log("Cancelled by user (ask before edits): " + label);
      return;
    }
  }
  log("Running: " + label + " …");
  chrome.runtime.sendMessage(Object.assign({ type: "flash-action" }, payload), function (res) {
    if (chrome.runtime.lastError) {
      log("❌ " + chrome.runtime.lastError.message);
      return;
    }
    if (res && res.ok) {
      if (res.text !== undefined) {
        log("✅ " + (res.title || "") + "\n" + (res.url || "") + "\n\n" + (res.text || "").slice(0, 1500));
      } else {
        log("✅ " + (res.message || "Done."));
      }
    } else {
      log("❌ " + ((res && res.error) || "Failed."));
    }
  });
}
function renderQueue() {
  var ol = $("extActionQueue");
  if (!ol) return;
  ol.innerHTML = "";
  if (!extQueue.length) {
    ol.innerHTML = "<li class='small'>القائمة فارغة — بدّل إلى «تحكم آلي» ثم اضغط أزرار الأفعال لإضافتها هنا.</li>";
    return;
  }
  extQueue.forEach(function (item, i) {
    var li = document.createElement("li");
    li.textContent = (i + 1) + ". " + item.label + (item.status === "done" ? " ✅" : item.status === "running" ? " ▶️" : item.status === "stopped" ? " ⏹" : " ⏳");
    if (item.status === "done") li.className = "done";
    if (item.status === "running") li.className = "running";
    ol.appendChild(li);
  });
}
function sendBrowserAction(payload) {
  return new Promise(function (resolve) {
    chrome.runtime.sendMessage(Object.assign({ type: "flash-action" }, payload), function (res) {
      if (chrome.runtime.lastError) { resolve({ ok: false, error: chrome.runtime.lastError.message }); return; }
      resolve(res || { ok: false, error: "Failed." });
    });
  });
}
function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
async function runQueue() {
  if (extQueueRunning) return;
  var pending = extQueue.filter(function (it) { return it.status === "pending"; });
  if (!pending.length) { log("القائمة فارغة — بدّل إلى «تحكم آلي» ثم اضغط أزرار الأفعال لإضافتها هنا."); return; }
  extQueueRunning = true; extQueueStop = false;
  log("▶ تنفيذ " + pending.length + " فعلاً بالترتيب… (اضغط ⏹ إيقاف للتوقف)");
  for (var i = 0; i < extQueue.length; i++) {
    var item = extQueue[i];
    if (item.status !== "pending") continue;
    if (extQueueStop) { item.status = "stopped"; continue; }
    item.status = "running"; renderQueue();
    log("▶ " + item.label + " …");
    var res = await sendBrowserAction(item.payload);
    item.status = "done";
    if (res && res.ok) {
      log("✅ " + item.label + (res.text !== undefined ? "\n" + (res.title || "") + "\n" + (res.text || "").slice(0, 500) : " — " + (res.message || "Done.")));
    } else {
      log("❌ " + item.label + " — " + ((res && res.error) || "Failed."));
    }
    renderQueue();
    if (i < extQueue.length - 1) await sleep(1200);
  }
  extQueueRunning = false;
  renderQueue();
  log(extQueueStop ? "⏹ أوقف المستخدم تنفيذ القائمة." : "✅ اكتمل تنفيذ القائمة.");
}
$("extRunQueueBtn").addEventListener("click", runQueue);
$("extStopQueueBtn").addEventListener("click", function () {
  extQueueStop = true;
  log("⏹ سيتوقف التنفيذ بعد الفعل الجاري…");
});
$("extClearQueueBtn").addEventListener("click", function () {
  if (extQueueRunning) { log("القائمة قيد التنفيذ الآن — اضغط ⏹ إيقاف أولاً."); return; }
  extQueue = [];
  renderQueue();
  log("🗑️ تم مسح القائمة.");
});
$("extGoBtn").addEventListener("click", function () {
  var url = $("extGoUrl").value.trim();
  if (!url) return;
  if (!/^https?:\/\//i.test(url)) url = "https://" + url;
  runBrowserAction({ action: "navigate", url: url }, "Go to " + url);
});
$("extClickBtn").addEventListener("click", function () {
  var text = $("extClickText").value.trim();
  if (!text) return;
  runBrowserAction({ action: "click", text: text }, "Click element with text: “" + text + "”");
});
$("extTypeBtn").addEventListener("click", function () {
  var field = $("extTypeField").value.trim();
  var text = $("extTypeText").value;
  if (!field) return;
  runBrowserAction({ action: "type", field: field, text: text }, "Type into field “" + field + "”");
});
$("extScrollDownBtn").addEventListener("click", function () {
  runBrowserAction({ action: "scroll", amount: 600 }, "Scroll down");
});
$("extScrollUpBtn").addEventListener("click", function () {
  runBrowserAction({ action: "scroll", amount: -600 }, "Scroll up");
});
$("extReadBtn").addEventListener("click", function () {
  runBrowserAction({ action: "read" }, "Read page title and text");
});
$("extYtUploadBtn").addEventListener("click", function () {
  runBrowserAction(
    { action: "navigate", url: "https://studio.youtube.com/channel/UC/videos/upload" },
    "Open YouTube Studio upload page"
  );
  log(getControlMode() === "auto"
    ? "Reminder: choosing the video file opens the OS file picker — YOU pick the file yourself. After the queued navigation runs, Flash clicks the next upload steps in order."
    : "Opening YouTube Studio upload…\nReminder: choosing the video file opens the OS file picker — YOU pick the file yourself. After that, Flash can click the next upload steps one approved click at a time.");
});

loadSettings();
renderQueue();
addMsg("assistant", "⚡ Flash is ready. Chat above, or use Browser Control below — every browser action needs your click first.");
