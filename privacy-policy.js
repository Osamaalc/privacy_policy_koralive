const root = document.documentElement;
const header = document.querySelector("[data-header]");
const progress = document.querySelector(".read-progress");
const themeToggle = document.querySelector("[data-theme-toggle]");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const storageKey = "koora-live-privacy-theme";

function setTheme(theme) {
  const nextTheme = theme === "light" ? "light" : "dark";
  root.dataset.theme = nextTheme;
  themeColorMeta?.setAttribute("content", nextTheme === "light" ? "#F2F5FA" : "#030A17");
  themeToggle?.setAttribute("aria-pressed", String(nextTheme === "light"));
  window.localStorage.setItem(storageKey, nextTheme);
}

function initTheme() {
  const savedTheme = window.localStorage.getItem(storageKey);
  const preferredLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  setTheme(savedTheme || (preferredLight ? "light" : "dark"));

  themeToggle?.addEventListener("click", () => {
    setTheme(root.dataset.theme === "light" ? "dark" : "light");
  });
}

function syncHeaderAndProgress() {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = maxScroll > 0 ? scrollTop / maxScroll : 0;

  header?.classList.toggle("is-scrolled", scrollTop > 12);
  progress?.style.setProperty("--read-progress", Math.min(Math.max(ratio, 0), 1).toString());
}

function initReveal() {
  const nodes = document.querySelectorAll(".reveal");

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    nodes.forEach((node) => node.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  nodes.forEach((node) => observer.observe(node));
}

function initToc() {
  const links = [...document.querySelectorAll("[data-toc] a")];
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (!links.length || !sections.length) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visible) {
        return;
      }

      links.forEach((link) => {
        const isCurrent = link.getAttribute("href") === `#${visible.target.id}`;
        if (isCurrent) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    },
    {
      rootMargin: "-18% 0px -58% 0px",
      threshold: [0.12, 0.3, 0.6]
    }
  );

  sections.forEach((section) => observer.observe(section));
  links[0].setAttribute("aria-current", "true");
}

initTheme();
initReveal();
initToc();
syncHeaderAndProgress();
window.addEventListener("scroll", syncHeaderAndProgress, { passive: true });
window.addEventListener("resize", syncHeaderAndProgress);
