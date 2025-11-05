const container = document.querySelector(".sh12-scroll-container");
const sections = document.querySelectorAll(".sh12-scroll-sec");

let currentIndex = 0;
let isScrolling = false;
let scrollTimeout = null;
const SCROLL_LOCK_DURATION = 800;
let startY = 0;
let isTouch = false;

function scrollToIndex(index) {
  if (index < 0 || index >= sections.length) return;

  currentIndex = index;
  sections[index].scrollIntoView({ behavior: "smooth" });
  updateActiveSection(index);
  updateActiveDot(index);
}

function updateActiveSection(index) {
  sections.forEach((sec, i) => {
    sec.classList.toggle("active", i === index);
  });
}

function updateActiveDot(index) {
  const dots = document.querySelectorAll(".scroll-indicator .dot");
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
}

function lockScroll() {
  isScrolling = true;
  clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(() => {
    isScrolling = false;
  }, SCROLL_LOCK_DURATION);
}

function handleScrollDirection(direction) {
  if (isScrolling) return;

  const nextIndex = currentIndex + direction;
  if (nextIndex >= 0 && nextIndex < sections.length) {
    scrollToIndex(nextIndex);
    lockScroll();
  }
}

function handleSwipe(dragDistanceY) {
  if (Math.abs(dragDistanceY) < 30 || isScrolling) return;
  const direction = dragDistanceY < 0 ? 1 : -1;
  handleScrollDirection(direction);
}

//이벤트 바인딩

container.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    if (e.deltaY === 0) return;
    const direction = e.deltaY > 0 ? 1 : -1;
    handleScrollDirection(direction);
  },
  { passive: false }
);

container.addEventListener("mousedown", (e) => {
  startY = e.clientY;
});

container.addEventListener("mouseup", (e) => {
  if (isScrolling) return;
  const dragDistanceY = e.clientY - startY;
  handleSwipe(dragDistanceY);
});

container.addEventListener("touchstart", (e) => {
  startY = e.touches[0].clientY;
  isTouch = true;
});

container.addEventListener("touchend", (e) => {
  if (!isTouch || isScrolling) return;
  const dragDistanceY = e.changedTouches[0].clientY - startY;
  handleSwipe(dragDistanceY);
  isTouch = false;
});

window.addEventListener("resize", () => {
  scrollToIndex(currentIndex);
});

//인디케이터 동적 생성

let indicatorContainer = document.querySelector(".scroll-indicator");

if (!indicatorContainer) {
  indicatorContainer = document.createElement("div");
  indicatorContainer.className = "scroll-indicator";
  document.body.appendChild(indicatorContainer);
}
indicatorContainer.innerHTML = "";

sections.forEach((_, i) => {
  const dot = document.createElement("span");
  dot.className = "dot";
  if (i === 0) dot.classList.add("active");

  dot.addEventListener("click", () => {
    if (i !== currentIndex && !isScrolling) {
      scrollToIndex(i);
      lockScroll();
    }
  });

  indicatorContainer.appendChild(dot);
});

//초기 섹션 active 설정

updateActiveSection(currentIndex);
