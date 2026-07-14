(function () {
  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("siteNav");

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  document.querySelectorAll(".accordion-item__header").forEach(function (header) {
    header.addEventListener("click", function () {
      var item = header.closest(".accordion-item");
      var isOpen = item.classList.toggle("is-open");
      header.setAttribute("aria-expanded", String(isOpen));
    });
  });

  document.querySelectorAll(".creators-section__list").forEach(function (list) {
    function updateFade() {
      var atEnd = list.scrollLeft + list.clientWidth >= list.scrollWidth - 1;
      list.classList.toggle("is-at-end", atEnd);
    }
    list.addEventListener("scroll", updateFade);
    updateFade();
  });
})();
