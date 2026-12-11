document.addEventListener("DOMContentLoaded", function () {
  var toggleBtn = document.querySelector(".sidebar-toggle");
  var sidebar = document.getElementById("subject-sidebar");

  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener("click", function () {
      var isOpen = sidebar.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Highlight active link in sidebar and expand its parent <details> on subpages
  var currentPath = window.location.pathname.replace(/index\.html$/, "");
  var isSubjectRoot = /\/materias\/[^/]+\/$/.test(currentPath);
  var links = document.querySelectorAll(".sidebar-link");

  links.forEach(function (link) {
    var linkUrl = new URL(link.href, window.location.origin);
    var linkPath = linkUrl.pathname.replace(/index\.html$/, "");
    if (linkPath === currentPath) {
      if (isSubjectRoot && !link.classList.contains("is-top-level")) {
        return;
      }
      link.classList.add("is-active");
      if (!isSubjectRoot) {
        var group = link.closest("details.sidebar-group");
        if (group) {
          group.open = true;
        }
      }
    }
  });
});
