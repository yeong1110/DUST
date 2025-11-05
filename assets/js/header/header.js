const toggleClass = (el, className) => {
  if (el) {
    el.classList.toggle(className);
  }
};

const removeClass = (el, className) => {
  if (el) {
    el.classList.remove(className);
  }
};

const addClass = (el, className) => {
  if (el) {
    el.classList.add(className);
  }
};

const handleToggle = (e) => {
  const getToggleBtn = (selector) => e.target.closest(selector);

  const header = document.querySelector(".sh12-head");
  const closeArea = document.querySelector(".sh12-layer-full");

  const MenuOpenBtn = getToggleBtn(".sh12-head-open");
  const MenuToggleBtn = getToggleBtn(".sh12-head-toggle");
  const cateMoreBtn = getToggleBtn(".sh12-head-more-toggle");
  const searchBtn = getToggleBtn(".sh12-head-search-toggle");

  // console.log(e.target);

  if (MenuOpenBtn) {
    addClass(header, "open");
  }
  if (MenuToggleBtn) {
    toggleClass(header, "open");
  }
  if (searchBtn) {
    toggleClass(header, "searchOpen");
    removeClass(header, "open");
  }
  if (cateMoreBtn) {
    toggleClass(e.target.closest(".sh12-head-menu-inner"), "active");
  }
  if (e.target == closeArea) {
    removeClass(header, "open");
  }
};

document.addEventListener("click", handleToggle);
