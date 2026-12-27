/* Pencatat kunjungan untuk halaman contoh. Mengikuti pilihan Tolak/Izinkan dari halaman utama. */
window.dataLayer = window.dataLayer || [];
function gtag(){ dataLayer.push(arguments); }
(function () {
  var ID = "G-Q92TVXBKYT", pilihan = null, tempat = "demo-" + (location.pathname.split("/")[2] || "lain");
  try { pilihan = localStorage.getItem("mandalike-lacak"); } catch (e) {}
  window["ga-disable-" + ID] = pilihan === "tolak";
  var eropa = ["AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU","MT","NL","PL","PT","RO","SK","SI","ES","SE","IS","LI","NO","GB","CH"];
  var iklan = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };
  gtag("consent", "default", Object.assign({ analytics_storage: "denied", region: eropa }, iklan));
  gtag("consent", "default", Object.assign({ analytics_storage: "granted" }, iklan));
  if (pilihan === "oke") gtag("consent", "update", { analytics_storage: "granted" });
  gtag("js", new Date());
  gtag("config", ID);
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me/"]');
    if (a) gtag("event", "klik_wa", { lokasi: tempat, bahasa: document.documentElement.lang });
  }, true);
  if (pilihan !== "tolak" && /(^|\.)mandalikedigital\.com$/.test(location.hostname)) {
    var t = document.createElement("script"); t.async = true;
    t.src = "https://www.googletagmanager.com/gtag/js?id=" + ID; document.head.appendChild(t);
  }
})();
