(function () {
  var cfg = window.SITE_CONFIG || {};

  function $all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }

  // 1) 설정 값 채우기
  $all("[data-config]").forEach(function (el) {
    var key = el.getAttribute("data-config");
    if (cfg[key]) el.textContent = cfg[key];
  });
  $all("[data-config-insta]").forEach(function (el) {
    if (cfg.instagram) el.textContent = "@" + cfg.instagram;
  });
  $all("[data-booking]").forEach(function (el) {
    if (cfg.bookingUrl) el.href = cfg.bookingUrl;
  });
  $all("[data-tel]").forEach(function (el) {
    if (cfg.phone) el.href = "tel:" + cfg.phone.replace(/[^0-9+]/g, "");
  });
  $all("[data-insta]").forEach(function (el) {
    if (cfg.instagram) el.href = "https://www.instagram.com/" + cfg.instagram + "/";
  });
  $all("[data-map]").forEach(function (el) {
    var q = encodeURIComponent(cfg.address || cfg.name || "");
    el.href = el.getAttribute("data-map") === "naver"
      ? "https://map.naver.com/p/search/" + q
      : "https://map.kakao.com/link/search/" + q;
  });

  // 2) 주소 복사
  $all("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = cfg[btn.getAttribute("data-copy")] || "";
      var done = function () {
        var old = btn.textContent;
        btn.textContent = "복사됨";
        setTimeout(function () { btn.textContent = old; }, 1500);
      };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () {});
    });
  });

  // 3) 사진: images 폴더에 해당 파일이 있으면 자동으로 표시
  $all("[data-photo]").forEach(function (box) {
    var src = box.getAttribute("data-photo");
    var img = new Image();
    img.onload = function () {
      box.style.backgroundImage = "url('" + src + "')";
      box.classList.add("has-img");
    };
    img.src = src;
  });

  // 4) 모바일 메뉴
  var toggle = document.querySelector(".nav__toggle");
  var nav = document.querySelector(".nav");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    $all(".nav__menu a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 5) 스크롤 시 상단 메뉴 배경
  var onScroll = function () { nav.classList.toggle("is-scrolled", window.scrollY > 40); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // 6) 등장 애니메이션
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    $all(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    $all(".reveal").forEach(function (el) { el.classList.add("is-visible"); });
  }

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
