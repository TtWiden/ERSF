document.addEventListener("DOMContentLoaded", function() {
  var header = document.getElementById("header");
  var hamburger = document.getElementById("hamburger");
  var nav = document.getElementById("nav");

  // On mobile, move nav outside header to fix stacking context
  // (backdrop-filter traps position:fixed children).
  // On desktop, nav stays inside header-main-nav-inner for flex layout.
  var navOriginalParent = nav.parentNode;
  var navNextSibling = nav.nextSibling;
  var mobileBreakpoint = 768;

  function handleNavPlacement() {
    if (window.innerWidth <= mobileBreakpoint) {
      // Move nav to body for mobile drawer
      if (nav.parentNode !== document.body) {
        document.body.insertBefore(nav, header.nextSibling);
      }
    } else {
      // Restore nav inside header for desktop flex layout
      if (nav.parentNode !== navOriginalParent) {
        navOriginalParent.insertBefore(nav, navNextSibling);
      }
    }
  }

  handleNavPlacement();
  window.addEventListener("resize", handleNavPlacement);

  // Create overlay element for mobile nav
  var overlay = document.createElement("div");
  overlay.classList.add("nav-overlay");
  document.body.insertBefore(overlay, nav);

  // ── Inject back button (top-left corner) ──
  var backBtn = document.createElement("button");
  backBtn.className = "nav-back-btn";
  backBtn.setAttribute("aria-label", "戻る");
  backBtn.innerHTML =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/>' +
    '</svg>';
  nav.insertBefore(backBtn, nav.firstChild);

  // ── Inject close button (top-right corner) ──
  var closeBtn = document.createElement("button");
  closeBtn.className = "nav-close-btn";
  closeBtn.setAttribute("aria-label", "閉じる");
  closeBtn.innerHTML = "&times;";
  nav.insertBefore(closeBtn, nav.firstChild);

  // ── Inject drawer brand (logo + EARS, centered below buttons) ──
  var brandDiv = document.createElement("div");
  brandDiv.className = "nav-drawer-brand";
  brandDiv.innerHTML =
    '<a href="about.html#philosophy" class="nav-drawer-logo-link"><img class="nav-drawer-logo" src="logo-drawer.png" alt="EARS"></a>' +
    '<span class="nav-drawer-brand-name">EARS</span>';
  // Insert brand after backBtn (before nav-list)
  var navList = nav.querySelector(".nav-list");
  nav.insertBefore(brandDiv, navList);

  // ── Inject English subtitles into nav-links (mobile only) ──
  var subtitleMap = {
    "nav.home":       "TOP PAGE",
    "nav.about":      "ABOUT US",
    "nav.whitepaper": "WHITE PAPER",
    "nav.services":   "COURSES & EVENTS",
    "nav.research":   "RESEARCH & DIALOGUE",
    "nav.scholarship":"SCHOLARSHIP",
    "nav.news":       "NEWS & PROGRAMS"
  };

  nav.querySelectorAll(".nav-link[data-i18n]").forEach(function(link) {
    var key = link.getAttribute("data-i18n");
    if (subtitleMap[key]) {
      var sub = document.createElement("span");
      sub.classList.add("menu-subtext");
      sub.textContent = subtitleMap[key];
      link.appendChild(sub);
    }
  });

  // ── Inject drawer footer ──
  var drawerFooter = document.createElement("div");
  drawerFooter.classList.add("nav-drawer-footer");
  drawerFooter.innerHTML = '<p>一般財団法人教育研究支援機構<br>Education Research Support Foundation<br>info@ears2023.org</p>';
  nav.appendChild(drawerFooter);

  // ── Hamburger menu toggle ──
  function openMenu() {
    hamburger.classList.add("active");
    hamburger.setAttribute("aria-expanded", "true");
    nav.classList.add("open");
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeMenu() {
    hamburger.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
    overlay.classList.remove("active");
    document.body.style.overflow = "";
    // Reset all open dropdowns
    nav.querySelectorAll(".nav-dropdown.open").forEach(function(dd) {
      dd.classList.remove("open");
    });
  }

  function toggleMenu() {
    if (nav.classList.contains("open")) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  hamburger.addEventListener("click", function(e) {
    e.preventDefault();
    toggleMenu();
  });

  overlay.addEventListener("click", function() {
    closeMenu();
  });

  closeBtn.addEventListener("click", function() {
    closeMenu();
  });

  backBtn.addEventListener("click", function() {
    closeMenu();
  });

  // Mobile dropdown toggle
  var dropdownParents = nav.querySelectorAll(".nav-has-dropdown");
  dropdownParents.forEach(function(parent) {
    var parentLink = parent.querySelector(".nav-link");
    var dropdown = parent.querySelector(".nav-dropdown");

    parentLink.addEventListener("click", function(e) {
      var isMobile = window.getComputedStyle(hamburger).display !== "none";
      if (isMobile) {
        e.preventDefault();
        // Close other open dropdowns
        nav.querySelectorAll(".nav-dropdown.open").forEach(function(dd) {
          if (dd !== dropdown) dd.classList.remove("open");
        });
        dropdown.classList.toggle("open");
      } else if (parentLink.getAttribute("href") === "#") {
        // Prevent scroll-to-top on desktop for # links
        e.preventDefault();
      }
    });
  });

  // Close menu when a nav link is clicked (except dropdown parents on mobile)
  nav.querySelectorAll("a").forEach(function(link) {
    link.addEventListener("click", function() {
      // Don't close if this is a dropdown parent link on mobile
      var isDropdownParent = link.closest(".nav-has-dropdown") && link.classList.contains("nav-link");
      if (isDropdownParent && window.getComputedStyle(hamburger).display !== "none") {
        return;
      }
      closeMenu();
    });
  });

  // ── Smart sticky: header-main-nav hides on scroll down, shows on scroll up ──
  var mainNav = document.querySelector(".header-main-nav");
  var topBar = document.querySelector(".header-top-bar");
  var lastScrollY = window.pageYOffset;
  var scrollThreshold = 10;

  function handleSmartSticky() {
    var currentY = window.pageYOffset;

    if (Math.abs(currentY - lastScrollY) <= scrollThreshold) return;

    if (currentY > lastScrollY && currentY > 100) {
      mainNav.classList.add("nav-hidden");
    } else {
      mainNav.classList.remove("nav-hidden");
    }
    lastScrollY = currentY;
  }

  window.addEventListener("scroll", handleSmartSticky, { passive: true });
  handleSmartSticky();

  // ── Smooth scroll for anchor links ──
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener("click", function(e) {
      var targetId = anchor.getAttribute("href");
      if (targetId === "#") return;

      var target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      var headerHeight = header.offsetHeight;
      var targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    });
  });

  // ── Fade-in on scroll (Intersection Observer) ──
  var fadeElements = document.querySelectorAll(".fade-in");

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    fadeElements.forEach(function(el) { observer.observe(el); });
  } else {
    fadeElements.forEach(function(el) { el.classList.add("visible"); });
  }

  /* ── Generic Accordion (whitepaper + programs) ── */
  document.querySelectorAll(".wp-acc-header, .prog-header").forEach(function(btn) {
    btn.addEventListener("click", function() {
      var expanded = btn.getAttribute("aria-expanded") === "true";
      var body = btn.nextElementSibling;

      if (expanded) {
        body.style.maxHeight = null;
        btn.setAttribute("aria-expanded", "false");
      } else {
        body.style.maxHeight = body.scrollHeight + "px";
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
});

/* ===================================
   いちごちゃん Chat Widget — 9 Images
   =================================== */

/* 9 image files */
var ICHIGO_IMG = {
  welcome:   "jwelcome.png",
  happy:     "jhappy.png",
  answer:    "janswer.png",
  loading:   "jloading.png",
  surprise:  "jsurprise.png",
  warning:   "jwarning.png",
  celebrate: "jcelebrate.png",
  comeon:    "jcomeon.png",
  bye:       "jbye.png"
};

/* Toggle chat panel */
function toggleIchigoChat() {
  var panel = document.getElementById("ichigoPanel");
  panel.classList.toggle("active");
  document.body.classList.toggle("chat-open", panel.classList.contains("active"));
}

/* Set floating button avatar */
function setIchigoFace(state) {
  var img = document.getElementById("ichigoBtnFace");
  if (img && ICHIGO_IMG[state]) img.src = ICHIGO_IMG[state];
}

/* Create avatar img for chat messages */
function makeAvatarHtml(state) {
  return '<img src="' + (ICHIGO_IMG[state] || ICHIGO_IMG.welcome) + '" alt="" class="ichigo-msg-avatar">';
}

/* Escape HTML */
function escapeHtml(str) {
  var div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* Send user message */
function sendIchigoMsg() {
  var input = document.getElementById("ichigoChatInput");
  var text = input.value.trim();
  if (!text) return;

  var body = document.getElementById("ichigoChatBody");

  /* User message */
  var userMsg = document.createElement("div");
  userMsg.className = "ichigo-msg ichigo-msg--user";
  userMsg.innerHTML = '<div class="ichigo-bubble">' + escapeHtml(text) + '</div>';
  body.appendChild(userMsg);
  input.value = "";
  body.scrollTop = body.scrollHeight;

  /* Floating button → loading */
  setIchigoFace("loading");

  /* Typing indicator */
  var typing = document.createElement("div");
  typing.className = "ichigo-msg ichigo-msg--ai ichigo-typing";
  typing.id = "ichigoTyping";
  typing.innerHTML =
    makeAvatarHtml("loading") +
    '<div class="ichigo-bubble">' +
      '<span class="ichigo-typing-dot"></span>' +
      '<span class="ichigo-typing-dot"></span>' +
      '<span class="ichigo-typing-dot"></span>' +
    '</div>';
  body.appendChild(typing);
  body.scrollTop = body.scrollHeight;

  /* Get reply */
  var reply = getIchigoReply(text);

  setTimeout(function() {
    var t = document.getElementById("ichigoTyping");
    if (t) t.remove();

    var face = reply.face || "answer";
    setIchigoFace(face);

    var aiMsg = document.createElement("div");
    aiMsg.className = "ichigo-msg ichigo-msg--ai";
    aiMsg.innerHTML = makeAvatarHtml(face) +
      '<div class="ichigo-bubble">' + reply.text + '</div>';
    body.appendChild(aiMsg);
    body.scrollTop = body.scrollHeight;

    /* Reset after 3s */
    setTimeout(function() { setIchigoFace("welcome"); }, 3000);
  }, 1200 + Math.random() * 800);
}

/* ── Offline reply logic (replace with API later) ── */
function getIchigoReply(text) {
  var t = text.toLowerCase();

  /* 奨学金 */
  if (t.indexOf("奨学金") !== -1 || t.indexOf("scholarship") !== -1) {
    return {
      face: "answer",
      text: "奨学金についてですにゃ！🍓 当財団では、学ぶ姿勢と考え続ける力を大切にする奨学金制度を運営していますみゃ。詳しくは<a href='scholarship.html'>奨学金ページ</a>をご覧くださいにゃ！"
    };
  }

  /* プログラム・講座 */
  if (t.indexOf("プログラム") !== -1 || t.indexOf("dx") !== -1 || t.indexOf("講座") !== -1 || t.indexOf("研修") !== -1) {
    return {
      face: "answer",
      text: "研修プログラムについてですにゃ！当財団では3つのプログラムを提供していますみゃ：<br>・<a href='dx-program.html'>DX推進リーダー育成</a><br>・<a href='ai-dx-academy.html'>AI-DX Academy</a><br>・<a href='realestate-dx.html'>不動産業AI-DX戦略</a><br>気になるものをクリックしてみゃ！"
    };
  }

  /* 白皮書 */
  if (t.indexOf("白皮書") !== -1 || t.indexOf("whitepaper") !== -1 || t.indexOf("ホワイトペーパー") !== -1) {
    return {
      face: "answer",
      text: "白皮書はAIと仮想通貨を社会・教育の視点から整理した文書ですにゃ。<a href='whitepaper.html'>こちら</a>から読めますみゃ！"
    };
  }

  /* 広報誌 */
  if (t.indexOf("萱") !== -1 || t.indexOf("かや") !== -1 || t.indexOf("広報") !== -1 || t.indexOf("kaya") !== -1) {
    return {
      face: "celebrate",
      text: "広報誌『萱（かや）』ですにゃ！🍓 思想や学びの断片を、やわらかな言葉で届ける冊子ですみゃ。<a href='kaya.html'>こちら</a>で読めますにゃ！"
    };
  }

  /* イベント・セミナー */
  if (t.indexOf("イベント") !== -1 || t.indexOf("セミナー") !== -1 || t.indexOf("ワークショップ") !== -1 || t.indexOf("迎新") !== -1) {
    return {
      face: "celebrate",
      text: "イベント情報は<a href='services.html#events'>講習・イベントページ</a>にまとめていますにゃ！セミナーやワークショップの情報をチェックしてみゃ！🎉"
    };
  }

  /* 挨拶 */
  if (t.indexOf("こんにちは") !== -1 || t.indexOf("hello") !== -1 || t.indexOf("hi") !== -1 || t.indexOf("你好") !== -1 || t.indexOf("はじめまして") !== -1) {
    return {
      face: "welcome",
      text: "こんにちはにゃ！🍓 いちごちゃんですみゃ。何でも聞いてくださいにゃ！"
    };
  }

  /* お別れ */
  if (t.indexOf("ばいばい") !== -1 || t.indexOf("さようなら") !== -1 || t.indexOf("bye") !== -1 || t.indexOf("またね") !== -1) {
    return {
      face: "bye",
      text: "ばいばいにゃ〜！🍓✨ またいつでも来てくださいみゃ！いちごちゃんはいつでもここにいるにゃ！"
    };
  }

  /* 感謝 */
  if (t.indexOf("ありがとう") !== -1 || t.indexOf("thank") !== -1 || t.indexOf("谢谢") !== -1) {
    return {
      face: "happy",
      text: "えへへ、お役に立てて嬉しいにゃ！🍓✨ いつでも聞いてくださいみゃ！"
    };
  }

  /* 驚き */
  if (t.indexOf("すごい") !== -1 || t.indexOf("まじ") !== -1 || t.indexOf("本当") !== -1 || t.indexOf("えっ") !== -1) {
    return {
      face: "surprise",
      text: "えっ！？ ほんとですかにゃ！🍓 それはびっくりですみゃ！"
    };
  }

  /* 励まし・不安 */
  if (t.indexOf("頑張") !== -1 || t.indexOf("不安") !== -1 || t.indexOf("心配") !== -1 || t.indexOf("大丈夫") !== -1 || t.indexOf("つらい") !== -1) {
    return {
      face: "comeon",
      text: "大丈夫ですにゃ！🍓✨ あなたは一人じゃないみゃ。いちごちゃんはいつでも応援していますにゃ！がんばれがんばれ〜みゃ！"
    };
  }

  /* 困りごと・わからない */
  if (t.indexOf("わからない") !== -1 || t.indexOf("困っ") !== -1 || t.indexOf("難し") !== -1 || t.indexOf("できない") !== -1) {
    return {
      face: "warning",
      text: "むむ…大変ですにゃ💦 一緒に考えるみゃ！もう少し詳しく教えてくれたら、もっとお手伝いできるかもですにゃ！"
    };
  }

  /* 注意・警告・詐欺 */
  if (t.indexOf("注意") !== -1 || t.indexOf("危険") !== -1 || t.indexOf("気をつけ") !== -1 || t.indexOf("詐欺") !== -1 || t.indexOf("締切") !== -1 || t.indexOf("deadline") !== -1) {
    return {
      face: "warning",
      text: "⚠️ 気をつけてくださいにゃ！いちごちゃんからのお願いですみゃ。怪しいと思ったら、信頼できる大人に相談してほしいにゃ！"
    };
  }

  /* 財団について */
  if (t.indexOf("財団") !== -1 || t.indexOf("機構") !== -1 || t.indexOf("about") !== -1) {
    return {
      face: "answer",
      text: "一般財団法人 教育研究支援機構は、社会が次に必要とする価値を教育として形にする団体ですにゃ。<a href='about.html'>詳しくはこちら</a>をご覧くださいみゃ！"
    };
  }

  /* デフォルト */
  return {
    face: "loading",
    text: "うーん、いい質問ですにゃ！🍓 いちごちゃんはまだ勉強中ですみゃ。もう少し詳しく教えてくれたら、もっとお手伝いできるかもですにゃ！"
  };
}
