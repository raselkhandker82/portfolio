/* Rasel's portfolio assistant — self-contained FAQ chatbot.
   No external service, account or API key needed. */
(function () {
  "use strict";
  if (window.__raselChatbot) return;
  window.__raselChatbot = true;

  var EMAIL = "raselkhandker82@gmail.com";
  var LINKS = {
    contra: "https://contra.com/raselkhandker82",
    guru: "https://www.guru.com/freelancers/md-rasel-mia-bd",
    kwork: "https://kwork.com/user/raselkhandker82",
    dribbble: "https://dribbble.com/raselkhandker82",
    behance: "https://www.behance.net/mdraselmia83",
    blog: "https://earlytoearning.blogspot.com/",
    hadith: "https://www.facebook.com/chotohadisboroshikkha",
    upwork: "https://www.upwork.com/freelancers/~011e781b7bbe9e001c",
    heylink: "https://heylink.me/raselkhandker82",
    premium: "https://premium.chat/raselkhandker82",
    googlesite: "https://sites.google.com/view/earlytoearning82/home",
    zedge: "https://www.zedge.net/profiles/cfbe6092-b742-4356-9706-abe7d33491d1"
  };

  function link(url, text) {
    return '<a href="' + url + '" target="_blank" rel="noopener">' + text + "</a>";
  }

  var ANSWERS = [
    {
      keys: ["service", "offer", "what do you do", "work", "design", "thumbnail", "logo", "poster", "banner", "social media post"],
      text: "I design social media posts, YouTube thumbnails, logos and product ads — clean, readable designs that help your brand get noticed. See examples on my " +
        link(LINKS.dribbble, "Dribbble") + " and " + link(LINKS.behance, "Behance") + "."
    },
    {
      keys: ["price", "cost", "charge", "rate", "how much", "fee", "budget"],
      text: "My starting prices: social media post design from $20, YouTube thumbnail from $10, logo design from $25, product ad design from $15. Final price depends on the work — email me at " +
        link("mailto:" + EMAIL, EMAIL) + " for an exact quote."
    },
    {
      keys: ["hire", "order", "buy", "book", "start", "project", "gig"],
      text: "Great, I'd love to work with you! You can hire me on " + link(LINKS.upwork, "Upwork") + ", " + link(LINKS.contra, "Contra") + ", " +
        link(LINKS.guru, "Guru") + " or " + link(LINKS.kwork, "Kwork") +
        ", or simply email me at " + link("mailto:" + EMAIL, EMAIL) + " with your project details."
    },
    {
      keys: ["contact", "email", "mail", "reach", "message", "talk"],
      text: "You can reach me by email: " + link("mailto:" + EMAIL, EMAIL) +
        ". I usually reply within a day. You can also message me through " + link(LINKS.contra, "Contra") + "."
    },
    {
      keys: ["where", "location", "country", "from", "live", "based"],
      text: "I'm Md Rasel Mia, a graphic designer and blogger based in Bangladesh. I work with clients online, wherever they are."
    },
    {
      keys: ["who", "about", "rasel", "yourself", "name"],
      text: "I'm Md Rasel Mia — graphic designer and blogger from Bangladesh. I create social media designs, thumbnails and logos, and I write about earning online on my blog " +
        link(LINKS.blog, "Early To Earning") + "."
    },
    {
      keys: ["blog", "article", "early to earning", "earning", "write", "writing"],
      text: "My blog is " + link(LINKS.blog, "Early To Earning") +
        " — honest, practical articles about saving money, freelancing and earning online for beginners."
    },
    {
      keys: ["hadith", "islamic", "facebook page", "video"],
      text: "I also run a Facebook Page with short Hadith story videos: " +
        link(LINKS.hadith, "ছোট হাদিস, বড় শিক্ষা") + ". You're welcome to follow it!"
    },
    {
      keys: ["portfolio", "example", "sample", "previous work", "dribbble", "behance"],
      text: "You can see my design work on " + link(LINKS.dribbble, "Dribbble") + " and " +
        link(LINKS.behance, "Behance") + ", and my services on " + link(LINKS.contra, "Contra") + "."
    },
    {
      keys: ["hello", "hi", "hey", "salam", "assalamu"],
      text: "Hello! 👋 I'm Rasel's assistant. Ask me about his services, prices, or how to hire him — or tap a button below."
    },
    {
      keys: ["thank", "thanks", "great", "nice", "good"],
      text: "You're welcome! 😊 Anything else — services, prices, or contact details?"
    },
    {
      keys: ["time", "delivery", "how long", "fast", "deadline", "turnaround"],
      text: "Delivery time depends on the design — small jobs like a thumbnail or social post are usually quick. Email me your deadline at " +
        link("mailto:" + EMAIL, EMAIL) + " and I'll confirm before we start."
    }
  ];

  var FALLBACK = "I'm a simple assistant, so I may not have that answer. For anything detailed, please email Rasel directly at " +
    link("mailto:" + EMAIL, EMAIL) + " — he'll be happy to help. You can also ask me about services, prices or hiring.";

  function answerFor(raw) {
    var q = " " + raw.toLowerCase().replace(/[^a-z0-9 ]/g, " ") + " ";
    var best = null, bestScore = 0;
    ANSWERS.forEach(function (a) {
      var score = 0;
      a.keys.forEach(function (k) { if (q.indexOf(k) !== -1) score += k.length; });
      if (score > bestScore) { bestScore = score; best = a; }
    });
    return best ? best.text : FALLBACK;
  }

  var css = [
    "#rasel-chat-btn{position:fixed;right:18px;bottom:18px;z-index:99999;width:58px;height:58px;border-radius:50%;border:none;cursor:pointer;background:#0e6b5c;color:#fff;font-size:26px;box-shadow:0 6px 20px rgba(6,35,29,.35);display:flex;align-items:center;justify-content:center}",
    "#rasel-chat-btn:hover{background:#0e3a33}",
    "#rasel-chat-box{position:fixed;right:18px;bottom:88px;z-index:99999;width:min(350px,calc(100vw - 24px));height:min(480px,calc(100vh - 110px));background:#fff;border-radius:16px;box-shadow:0 12px 40px rgba(6,35,29,.35);display:none;flex-direction:column;overflow:hidden;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}",
    "#rasel-chat-box.open{display:flex}",
    "#rasel-chat-head{background:#0e3a33;color:#fff;padding:14px 16px;display:flex;justify-content:space-between;align-items:center}",
    "#rasel-chat-head b{font-size:15px;display:block}",
    "#rasel-chat-head span{font-size:12px;color:#d9ece5}",
    "#rasel-chat-close{background:none;border:none;color:#fff;font-size:20px;cursor:pointer;line-height:1}",
    "#rasel-chat-msgs{flex:1;overflow-y:auto;padding:14px;background:#f4faf7;display:flex;flex-direction:column;gap:8px}",
    ".rc-msg{max-width:85%;padding:9px 12px;border-radius:14px;font-size:14px;line-height:1.45;word-wrap:break-word}",
    ".rc-bot{background:#fff;border:1px solid #d9ece5;align-self:flex-start;border-bottom-left-radius:4px;color:#123}",
    ".rc-user{background:#0e6b5c;color:#fff;align-self:flex-end;border-bottom-right-radius:4px}",
    ".rc-msg a{color:#0e6b5c;font-weight:600}",
    ".rc-user a{color:#ffd98a}",
    "#rasel-chat-quick{display:flex;flex-wrap:wrap;gap:6px;padding:8px 12px;background:#f4faf7;border-top:1px solid #d9ece5}",
    "#rasel-chat-quick button{border:1px solid #0e6b5c;color:#0e6b5c;background:#fff;border-radius:999px;padding:5px 12px;font-size:13px;cursor:pointer}",
    "#rasel-chat-quick button:hover{background:#0e6b5c;color:#fff}",
    "#rasel-chat-form{display:flex;gap:8px;padding:10px 12px;border-top:1px solid #d9ece5;background:#fff}",
    "#rasel-chat-input{flex:1;border:1px solid #cfe3da;border-radius:999px;padding:9px 14px;font-size:14px;outline:none;min-width:0}",
    "#rasel-chat-input:focus{border-color:#0e6b5c}",
    "#rasel-chat-send{background:#0e6b5c;color:#fff;border:none;border-radius:999px;padding:9px 16px;font-size:14px;cursor:pointer}",
    "@media(max-width:480px){#rasel-chat-box{right:12px;bottom:82px}#rasel-chat-btn{right:14px;bottom:14px}}"
  ].join("\n");

  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var btn = document.createElement("button");
  btn.id = "rasel-chat-btn";
  btn.setAttribute("aria-label", "Chat with Rasel's assistant");
  btn.textContent = "💬";

  var box = document.createElement("div");
  box.id = "rasel-chat-box";
  box.innerHTML =
    '<div id="rasel-chat-head"><div><b>Rasel\'s Assistant</b><span>Ask about services &amp; prices</span></div>' +
    '<button id="rasel-chat-close" aria-label="Close chat">×</button></div>' +
    '<div id="rasel-chat-msgs"></div>' +
    '<div id="rasel-chat-quick"></div>' +
    '<form id="rasel-chat-form"><input id="rasel-chat-input" type="text" placeholder="Type your question…" autocomplete="off">' +
    '<button id="rasel-chat-send" type="submit">Send</button></form>';

  document.body.appendChild(btn);
  document.body.appendChild(box);

  var msgs = box.querySelector("#rasel-chat-msgs");
  var quick = box.querySelector("#rasel-chat-quick");
  var form = box.querySelector("#rasel-chat-form");
  var input = box.querySelector("#rasel-chat-input");
  var greeted = false;

  function addMsg(html, who) {
    var d = document.createElement("div");
    d.className = "rc-msg " + (who === "user" ? "rc-user" : "rc-bot");
    if (who === "user") d.textContent = html; else d.innerHTML = html;
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function ask(text) {
    addMsg(text, "user");
    setTimeout(function () { addMsg(answerFor(text), "bot"); }, 350);
  }

  ["Services", "Prices", "Contact", "Hire me"].forEach(function (label) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.addEventListener("click", function () { ask(label); });
    quick.appendChild(b);
  });

  btn.addEventListener("click", function () {
    var open = box.classList.toggle("open");
    if (open && !greeted) {
      greeted = true;
      addMsg("Hello! 👋 I'm Rasel's assistant. Ask me about his design services, prices, or how to hire him.", "bot");
    }
    if (open) input.focus();
  });
  box.querySelector("#rasel-chat-close").addEventListener("click", function () {
    box.classList.remove("open");
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (!text) return;
    input.value = "";
    ask(text);
  });
})();
