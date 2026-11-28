"use strict";
// Flash content script: runs ONLY in the active tab, and ONLY does what the user
// approved by clicking a button in the Flash side panel. No autonomous actions.

function visibleText(el) {
  return (el.innerText || el.textContent || "").trim();
}

function isVisible(el) {
  if (!el || !el.getBoundingClientRect) return false;
  var r = el.getBoundingClientRect();
  if (r.width === 0 && r.height === 0) return false;
  var cs = window.getComputedStyle(el);
  return cs.display !== "none" && cs.visibility !== "hidden";
}

function findClickable(text) {
  var needle = String(text || "").trim().toLowerCase();
  if (!needle) return null;
  if (needle.indexOf("css:") === 0) {
    try { return document.querySelector(needle.slice(4).trim()); } catch (e) { return null; }
  }
  var els = Array.prototype.slice.call(document.querySelectorAll("button, a, [role='button'], input[type='submit'], input[type='button'], summary"));
  var el = els.find(function (e) { return isVisible(e) && visibleText(e).toLowerCase() === needle; });
  if (!el) el = els.find(function (e) { return isVisible(e) && visibleText(e).toLowerCase().indexOf(needle) !== -1; });
  return el || null;
}

function findField(q) {
  var query = String(q || "").trim();
  if (!query) return null;
  if (query.indexOf("css:") === 0) {
    try { return document.querySelector(query.slice(4).trim()); } catch (e) { return null; }
  }
  var needle = query.toLowerCase();
  var fields = Array.prototype.slice.call(document.querySelectorAll("input, textarea, [contenteditable='true']"));
  var el = fields.find(function (f) {
    if (!isVisible(f)) return false;
    return ((f.placeholder || "").toLowerCase().indexOf(needle) !== -1) ||
      ((f.getAttribute("aria-label") || "").toLowerCase().indexOf(needle) !== -1) ||
      ((f.name || "").toLowerCase() === needle);
  });
  if (!el) {
    el = fields.find(function (f) {
      if (!isVisible(f)) return false;
      if (f.id) {
        var lab = document.querySelector("label[for='" + CSS.escape(f.id) + "']");
        if (lab && lab.textContent.toLowerCase().indexOf(needle) !== -1) return true;
      }
      var wrap = f.closest("label");
      return wrap ? wrap.textContent.toLowerCase().indexOf(needle) !== -1 : false;
    });
  }
  return el || null;
}

function setFieldValue(el, value) {
  el.focus();
  if (el.isContentEditable) {
    el.textContent = value;
  } else {
    var proto = el.tagName === "TEXTAREA" ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype;
    var desc = Object.getOwnPropertyDescriptor(proto, "value");
    if (desc && desc.set) desc.set.call(el, value);
    else el.value = value;
  }
  el.dispatchEvent(new Event("input", { bubbles: true }));
  el.dispatchEvent(new Event("change", { bubbles: true }));
}

chrome.runtime.onMessage.addListener(function (msg, sender, sendResponse) {
  if (!msg) return false;
  if (msg.type === "flash-ping") {
    sendResponse({ ok: true });
    return false;
  }
  if (msg.type !== "flash-action") return false;
  try {
    if (msg.action === "read") {
      var text = (document.body ? document.body.innerText : "").slice(0, 5000);
      sendResponse({ ok: true, title: document.title, url: location.href, text: text });
    } else if (msg.action === "click") {
      var el = findClickable(String(msg.text || ""));
      if (!el) {
        sendResponse({ ok: false, error: "No visible clickable element with that text on this page." });
        return false;
      }
      el.click();
      sendResponse({ ok: true, message: "Clicked <" + el.tagName.toLowerCase() + "> \u201c" + visibleText(el).slice(0, 80) + "\u201d" });
    } else if (msg.action === "type") {
      var field = findField(String(msg.field || ""));
      if (!field) {
        sendResponse({ ok: false, error: "No field found for that name/selector on this page." });
        return false;
      }
      setFieldValue(field, String(msg.text || ""));
      sendResponse({ ok: true, message: "Typed into <" + field.tagName.toLowerCase() + ">." });
    } else if (msg.action === "scroll") {
      window.scrollBy({ top: (msg.amount || 600), behavior: "smooth" });
      sendResponse({ ok: true, message: "Scrolled." });
    } else {
      sendResponse({ ok: false, error: "Unknown action: " + msg.action });
    }
  } catch (e) {
    sendResponse({ ok: false, error: String((e && e.message) || e) });
  }
  return false;
});
