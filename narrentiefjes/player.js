(function () {
  document.querySelectorAll(".nav-menu a").forEach(function (link) {
    link.addEventListener("click", function () {
      var menu = link.closest("details");
      window.setTimeout(function () {
        if (menu) menu.open = false;
      }, 0);
    });
  });

  var frame = document.querySelector("[data-video-frame]");
  if (!frame) return;

  var link = frame.querySelector("a");
  if (!link) return;

  var hint = link.querySelector(".external-hint");
  if (hint) hint.remove();

  var label = link.querySelector(".video-poster__text");
  if (label) label.textContent = "Speel de video af";

  link.removeAttribute("target");
  link.removeAttribute("rel");

  link.addEventListener("click", function (event) {
    event.preventDefault();

    var iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/4JEYHWgY-s4?autoplay=1";
    iframe.title = "De Narrentiefjes op YouTube";
    iframe.setAttribute(
      "allow",
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    );
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;
    frame.replaceChildren(iframe);
  });
})();
