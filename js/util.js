/* Small, dependency-free helpers. All DOM text goes through textContent (no HTML string injection) for XSS safety. */
(function () {
  "use strict";

  function el(tag, attrs) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === "class") node.className = v;
        else if (k === "text") node.textContent = v;
        else if (k.slice(0, 2) === "on" && typeof v === "function") node.addEventListener(k.slice(2), v);
        else if (k === "dataset") Object.keys(v).forEach(function (d) { node.dataset[d] = v[d]; });
        else if (k === "value") node.value = v;
        else if (k === "checked" || k === "disabled" || k === "selected") node[k] = !!v;
        else if (k === "href") node.setAttribute("href", safeHref(v));
        else node.setAttribute(k, v === true ? "" : String(v));
      });
    }
    for (var i = 2; i < arguments.length; i++) append(node, arguments[i]);
    return node;
  }
  function append(node, child) {
    if (child === null || child === undefined || child === false) return;
    if (Array.isArray(child)) { child.forEach(function (c) { append(node, c); }); return; }
    if (typeof child === "string" || typeof child === "number") node.appendChild(document.createTextNode(String(child)));
    else node.appendChild(child);
  }
  function safeHref(v) {
    v = String(v || "");
    return /^(https:\/\/|#|mailto:)/i.test(v) ? v : "#";
  }
  function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); return node; }

  /* Paragraph text → <p> elements */
  function paras(text, cls) {
    return String(text || "").split(/\n{2,}/).map(function (p) {
      var node = el("p", { class: cls || null });
      p.split("\n").forEach(function (line, i) { if (i) node.appendChild(el("br")); node.appendChild(document.createTextNode(line)); });
      return node;
    });
  }

  /* Highlight `needle` inside `text`, returning DOM nodes (safe). */
  function highlight(text, needle) {
    var frag = document.createDocumentFragment();
    text = String(text || "");
    var n = String(needle || "").trim().replace(/^["'“]+|["'”]+$/g, "");
    var idx = n.length > 6 ? text.toLowerCase().indexOf(n.toLowerCase()) : -1;
    if (idx < 0) { frag.appendChild(document.createTextNode(text)); return { node: frag, found: false }; }
    frag.appendChild(document.createTextNode(text.slice(0, idx)));
    frag.appendChild(el("mark", { class: "evidence" }, text.slice(idx, idx + n.length)));
    frag.appendChild(document.createTextNode(text.slice(idx + n.length)));
    return { node: frag, found: true };
  }

  var store = {
    get: function (k, def) {
      try { var v = window.localStorage.getItem("celpip:" + k); return v === null ? def : JSON.parse(v); } catch (e) { return def; }
    },
    set: function (k, v) { try { window.localStorage.setItem("celpip:" + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    del: function (k) { try { window.localStorage.removeItem("celpip:" + k); } catch (e) { /* ignore */ } },
    clearAll: function () {
      try { Object.keys(window.localStorage).forEach(function (k) { if (k.indexOf("celpip:") === 0) window.localStorage.removeItem(k); }); } catch (e) { /* ignore */ }
    }
  };

  function fmtTime(sec) {
    sec = Math.max(0, Math.round(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return m + ":" + (s < 10 ? "0" : "") + s;
  }
  function wordCount(s) { return (String(s || "").trim().match(/[A-Za-z0-9’']+(?:[-’'][A-Za-z0-9]+)*/g) || []).length; }

  /* Countdown timer; calls onTick(remaining) each second and onEnd() at 0. */
  function Countdown(seconds, onTick, onEnd) {
    var end = Date.now() + seconds * 1000, stopped = false, id;
    function tick() {
      if (stopped) return;
      var rem = Math.max(0, Math.round((end - Date.now()) / 1000));
      onTick && onTick(rem);
      if (rem <= 0) { stopped = true; clearInterval(id); onEnd && onEnd(); }
    }
    id = setInterval(tick, 250);
    setTimeout(tick, 0);
    return {
      stop: function () { stopped = true; clearInterval(id); },
      remaining: function () { return Math.max(0, Math.round((end - Date.now()) / 1000)); },
      elapsed: function () { return seconds - Math.max(0, (end - Date.now()) / 1000); }
    };
  }

  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* SVG strings are rendered through <img src="data:..."> so any embedded script can never execute. */
  function svgImg(svg, alt) {
    var src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(String(svg || ""));
    return el("img", { src: src, alt: alt || "Scene", class: "scene-img" });
  }

  /* Promise-based modal (replaces alert/confirm so nothing blocks). */
  function modal(title, body, buttons) {
    return new Promise(function (resolve) {
      var back = el("div", { class: "modal-back", role: "dialog", "aria-modal": "true", "aria-label": title });
      var box = el("div", { class: "modal" }, el("h3", { text: title }));
      append(box, typeof body === "string" ? el("p", { text: body }) : body);
      var row = el("div", { class: "modal-actions" });
      (buttons || [{ label: "OK", value: true, primary: true }]).forEach(function (b) {
        row.appendChild(el("button", { class: "btn " + (b.primary ? "btn-primary" : b.danger ? "btn-danger" : "btn-ghost"), text: b.label,
          onclick: function () { document.body.removeChild(back); resolve(b.value); } }));
      });
      box.appendChild(row);
      back.appendChild(box);
      document.body.appendChild(back);
      var f = row.querySelector(".btn-primary") || row.querySelector("button");
      if (f) f.focus();
    });
  }
  function toast(msg) {
    var t = el("div", { class: "toast", role: "status", text: msg });
    document.body.appendChild(t);
    setTimeout(function () { t.classList.add("show"); }, 10);
    setTimeout(function () { t.classList.remove("show"); setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 300); }, 2600);
  }
  function download(name, text, type) {
    var a = el("a", { download: name });
    a.href = URL.createObjectURL(new Blob([text], { type: type || "application/json" }));
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  window.U = { el: el, append: append, clear: clear, paras: paras, highlight: highlight, store: store, fmtTime: fmtTime,
    wordCount: wordCount, Countdown: Countdown, uid: uid, shuffle: shuffle, svgImg: svgImg, modal: modal, toast: toast, download: download };
})();
