// Slotz NG Help button: small, draggable, tap to open. Add before </body>: <script src="help.js"></script>
(function () {
  var PHONE = "2348102407071";
  var EMAIL = "getslotz.ng@gmail.com";
  var text = "Hello Slotz support, I need help.\n\nName:\nEvent:\nTicket no or payment reference:\nProblem:";
  var wa = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(text);
  var mail = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Slotz help") +
    "&body=" + encodeURIComponent(text);

  var css = document.createElement("style");
  css.textContent =
    "#slz-btn{position:fixed;right:14px;bottom:calc(24px + env(safe-area-inset-bottom,0px));z-index:9998;" +
    "width:50px;height:50px;border-radius:50%;padding:0;background:#4b21c9;color:#fff;border:2px solid #f5f3ff;" +
    "font:700 24px Roboto,system-ui,sans-serif;line-height:1;cursor:pointer;touch-action:none;" +
    "box-shadow:0 4px 14px rgba(0,0,0,.35);user-select:none;-webkit-user-select:none}" +
    "#slz-box{position:fixed;z-index:9999;width:min(250px,80vw);background:#211d3f;color:#f5f3ff;" +
    "border:2px solid #37306b;border-radius:14px;padding:16px;font:14px/1.4 Roboto,system-ui,sans-serif;" +
    "box-shadow:0 8px 28px rgba(0,0,0,.35)}" +
    "#slz-box[hidden]{display:none}" +
    "#slz-box p{margin:0 0 12px}" +
    "#slz-box a,#slz-box button.alt{box-sizing:border-box;display:block;width:100%;text-align:center;text-decoration:none;font:600 14px Roboto,system-ui,sans-serif;" +
    "padding:11px;border-radius:8px;margin-top:8px;border:2px solid #f5f3ff;color:#f5f3ff;background:none;cursor:pointer}" +
    "#slz-box textarea{width:100%;min-height:96px;box-sizing:border-box;background:#15122b;color:#f5f3ff;" +
    "border:2px solid #37306b;border-radius:8px;padding:10px;font:14px Roboto,system-ui,sans-serif;resize:vertical}" +
    "#slz-box textarea:focus{outline:none;border-color:#6c3cf0}" +
    "#slz-btn svg{display:block;margin:auto}" +
    "#slz-box a.main,#slz-box button.main{background:#c6f432;border-color:#c6f432;color:#15122b}" +
    "#slz-box a.small,#slz-box button.small{border:0;text-decoration:underline;font-weight:500;color:#a9a3cc;padding:8px 0 0}";
  document.head.appendChild(css);

  var box = document.createElement("div");
  box.id = "slz-box";
  box.hidden = true;
  box.innerHTML =
    '<div id="slz-main">' +
    "<p><b>Need help or have a complaint?</b><br>Send your name, event and ticket number.</p>" +
    '<a class="main" target="_blank" rel="noopener" href="' + wa + '">Chat on WhatsApp</a>' +
    '<a href="' + mail + '">Send an email</a>' +
    '<button type="button" class="alt" id="slz-fbopen">Give feedback</button>' +
    '<a class="small" href="faq.html">FAQ</a>' +
    '<a class="small" href="terms.html">Terms and refunds</a>' +
    "</div>" +
    '<div id="slz-fb" hidden>' +
    "<p><b>Tell us what you think</b><br>What can we improve on Slotz?</p>" +
    '<textarea id="slz-fbtext" maxlength="800" placeholder="Type your feedback here"></textarea>' +
    '<a class="main" id="slz-fbsend" target="_blank" rel="noopener" href="#">Send on WhatsApp</a>' +
    '<button type="button" class="alt small" id="slz-fbback">Back</button>' +
    "</div>";

  var btn = document.createElement("button");
  btn.id = "slz-btn";
  btn.type = "button";
  var ICON = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.8 8.8 0 0 1-3.6-.8L3 21l1.9-4.9A8.3 8.3 0 0 1 3 11.5 8.5 8.5 0 0 1 12 3a8.5 8.5 0 0 1 9 8.5z"/><circle cx="8.5" cy="11.5" r=".6" fill="#fff"/><circle cx="12" cy="11.5" r=".6" fill="#fff"/><circle cx="15.5" cy="11.5" r=".6" fill="#fff"/></svg>';
  btn.innerHTML = ICON;
  btn.setAttribute("aria-label", "Help");
  btn.setAttribute("aria-expanded", "false");

  document.body.appendChild(box);
  document.body.appendChild(btn);

  var fbBox = document.getElementById("slz-fb"), mainBox = document.getElementById("slz-main");
  var fbText = document.getElementById("slz-fbtext"), fbSend = document.getElementById("slz-fbsend");
  function showFb(on) {
    fbBox.hidden = !on;
    mainBox.hidden = on;
    if (!box.hidden) place();
  }
  document.getElementById("slz-fbopen").onclick = function () { showFb(true); };
  document.getElementById("slz-fbback").onclick = function () { showFb(false); };
  function fbLink() {
    var t = fbText.value.trim();
    fbSend.href = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent("Slotz feedback:\n" + t);
  }
  fbText.oninput = fbLink;
  fbSend.onclick = function (e) {
    if (!fbText.value.trim()) { e.preventDefault(); fbText.focus(); }
  };
  fbLink();

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  function place() {
    var r = btn.getBoundingClientRect();
    var w = box.offsetWidth || 250;
    box.style.left = clamp(r.right - w, 8, window.innerWidth - w - 8) + "px";
    if (r.top > window.innerHeight / 2) {
      box.style.top = "auto";
      box.style.bottom = (window.innerHeight - r.top + 8) + "px";
    } else {
      box.style.bottom = "auto";
      box.style.top = (r.bottom + 8) + "px";
    }
  }

  function setOpen(open) {
    box.hidden = !open;
    if (open) { btn.textContent = "\u00d7"; } else { btn.innerHTML = ICON; showFb(false); }
    btn.setAttribute("aria-expanded", String(open));
    if (open) place();
  }

  function moveTo(x, y) {
    var s = btn.offsetWidth;
    btn.style.left = clamp(x, 6, window.innerWidth - s - 6) + "px";
    btn.style.top = clamp(y, 6, window.innerHeight - s - 6) + "px";
    btn.style.right = "auto";
    btn.style.bottom = "auto";
  }

  try {
    var saved = JSON.parse(localStorage.getItem("slz-help-pos"));
    if (saved && typeof saved.x === "number") moveTo(saved.x, saved.y);
  } catch (e) {}

  var startX, startY, baseX, baseY, moved = false, down = false;

  btn.addEventListener("pointerdown", function (e) {
    var r = btn.getBoundingClientRect();
    down = true; moved = false;
    startX = e.clientX; startY = e.clientY;
    baseX = r.left; baseY = r.top;
    btn.setPointerCapture(e.pointerId);
  });

  btn.addEventListener("pointermove", function (e) {
    if (!down) return;
    var dx = e.clientX - startX, dy = e.clientY - startY;
    if (!moved && Math.abs(dx) + Math.abs(dy) < 8) return;
    moved = true;
    moveTo(baseX + dx, baseY + dy);
    if (!box.hidden) place();
  });

  btn.addEventListener("pointerup", function () {
    if (!down) return;
    down = false;
    if (moved) {
      var r = btn.getBoundingClientRect();
      try { localStorage.setItem("slz-help-pos", JSON.stringify({ x: r.left, y: r.top })); } catch (e) {}
    } else {
      setOpen(box.hidden);
    }
  });

  btn.addEventListener("pointercancel", function () { down = false; });
})();
