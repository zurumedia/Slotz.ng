// Slotz NG Help button. Add before </body>: <script src="help.js"></script>
(function () {
  var PHONE = "2348102407071";
  var EMAIL = "getslotz.ng@gmail.com";
  var text = "Hello Slotz support, I need help.\n\nName:\nEvent:\nTicket no or payment reference:\nProblem:";
  var wa = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(text);
  var mail = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Slotz help") +
    "&body=" + encodeURIComponent(text);

  var css = document.createElement("style");
  css.textContent =
    "#slz-btn{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:9998;" +
    "background:#6c3cf0;color:#fff;border:2px solid #f5f3ff;border-radius:99px;padding:12px 20px;" +
    "font:700 15px Roboto,system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.3)}" +
    "#slz-box{position:fixed;right:16px;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:9999;" +
    "width:260px;background:#211d3f;color:#f5f3ff;border:2px solid #37306b;border-radius:14px;padding:16px;" +
    "font:14px/1.4 Roboto,system-ui,sans-serif;box-shadow:0 8px 28px rgba(0,0,0,.25)}" +
    "#slz-box[hidden]{display:none}" +
    "#slz-box p{margin:0 0 12px}" +
    "#slz-box a{display:block;text-align:center;text-decoration:none;font-weight:600;" +
    "padding:11px;border-radius:8px;margin-top:8px;border:2px solid #f5f3ff;color:#f5f3ff}" +
    "#slz-box a.main{background:#c6f432;border-color:#c6f432;color:#15122b}";
  document.head.appendChild(css);document.body.style.paddingBottom = "72px";

  var box = document.createElement("div");
  box.id = "slz-box";
  box.hidden = true;
  box.innerHTML =
    "<p><b>Need help or have a complaint?</b><br>Send your name, event and ticket number.</p>" +
    '<a class="main" target="_blank" rel="noopener" href="' + wa + '">Chat on WhatsApp</a>' +
    '<a href="' + mail + '">Send an email</a>' +
    '<a href="terms.html" style="border:0;text-decoration:underline;font-weight:500;color:#a9a3cc">Terms and refunds</a>';

  var btn = document.createElement("button");
  btn.id = "slz-btn";
  btn.type = "button";
  btn.textContent = "Help";
  btn.setAttribute("aria-expanded", "false");
  btn.onclick = function () {
    box.hidden = !box.hidden;
    btn.textContent = box.hidden ? "Help" : "Close";
    btn.setAttribute("aria-expanded", String(!box.hidden));
  };

  document.body.appendChild(box);
  document.body.appendChild(btn);
})();
