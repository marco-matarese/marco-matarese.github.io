const menu = document.getElementById("menu");
const nav = document.getElementById("sections");
const links = [...nav.querySelectorAll("a")];
const sections = links.map(link => document.querySelector(link.hash));

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
}

menu.hidden = false;
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener("focusin", event => {
  if (event.target !== menu && !nav.contains(event.target)) setMenu(false);
});
window.matchMedia("(max-width: 960px)").addEventListener("change", () => setMenu(false));

// The footer may be too short to reach the middle of the viewport.
function highlightSection() {
  const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const current = end ? sections.at(-1) : sections.findLast(section =>
    section.getBoundingClientRect().top <= window.innerHeight * .45
  );
  for (const link of links) {
    if (link.hash === "#" + current?.id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

window.addEventListener("scroll", highlightSection, { passive: true });
window.addEventListener("resize", highlightSection);
window.addEventListener("load", highlightSection);

const more = document.getElementById("more");
const earlier = document.getElementById("earlier");
earlier.hidden = true;
more.hidden = false;
more.addEventListener("click", () => {
  earlier.hidden = !earlier.hidden;
  more.setAttribute("aria-expanded", String(!earlier.hidden));
  more.textContent = earlier.hidden ? "Show more publications" : "Show fewer publications";
  if (earlier.hidden) more.scrollIntoView({ block: "nearest" });
  highlightSection();
});

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("enter");
      reveal.unobserve(entry.target);
    }
  });
  document.querySelectorAll(".photo, .stats, .panel, .highlights article, .timeline, .papers")
    .forEach(element => reveal.observe(element));
}
