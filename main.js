const menuButton = document.getElementById("menu-toggle");
const nav = document.getElementById("main-nav");

if (menuButton && nav) {
  const navLinks = Array.from(nav.querySelectorAll("a[data-link]"));
  const currentPage = document.body.dataset.page;

  function setActiveLink(pageKey) {
    navLinks.forEach((link) => {
      const isActive = link.dataset.link === pageKey;
      link.classList.toggle("active", isActive);
    });
  }

  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      setActiveLink(link.dataset.link || "");
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });

  if (currentPage) {
    setActiveLink(currentPage);
  }
}

const yearNode = document.getElementById("year");
if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}
