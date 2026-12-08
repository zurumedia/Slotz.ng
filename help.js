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
    "background:#141414;color:#fff;border:2px solid #fff;border-radius:99px;padding:12px 20px;" +
    "font:600 15px sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.3)}" +
    "#slz-box{position:fixed;right:16px;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:9999;" +
    "width:260px;background:#fff;color:#141414;border:1px solid #ddd;border-radius:14px;padding:16px;" +
    "font:14px/1.4 sans-serif;box-shadow:0 8px 28px rgba(0,0,0,.25)}" +
    "#slz-box[hidden]{display:none}" +
    "#slz-box p{margin:0 0 12px}" +
    "#slz-box a{display:block;text-align:center;text-decoration:none;font-weight:600;" +
    "padding:11px;border-radius:8px;margin-top:8px;border:1px solid #141414;color:#141414}" +
    "#slz-box a.main{background:#141414;color:#fff}";
  document.head.appendChild(css);

  var box = document.createElement("div");
  box.id = "slz-box";
  box.hidden = true;
  box.innerHTML =
    "<p><b>Need help or have a complaint?</b><br>Send your name, event and ticket number.</p>" +
    '<a class="main" target="_blank" rel="noopener" href="' + wa + '">Chat on WhatsApp</a>' +
    '<a href="' + mail + '">Send an email</a>';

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
