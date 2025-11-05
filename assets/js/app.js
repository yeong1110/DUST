// 뒤로가기
const goBack = () => {
  const isFirstVisit = !sessionStorage.getItem("visited");
  // 첫 방문 감지
  if (isFirstVisit) {
    sessionStorage.setItem("visited", "true");
    window.location.href = "/";
  } else {
    history.back();
  }
};

// swiper
const sh12Swiper = (name, option) => {
  const elements = document.querySelectorAll(name);

  if (!elements.length) {
    console.error(`code:sh12-swiper 해당하는 스와이퍼가 없습니다`);
    return;
  }

  elements.forEach((el) => new Swiper(el, option));
};

// 윈도우 스크롤 감지(스크롤 내리면)
let timer;

const isScroll = () => {
  if (timer) cancelAnimationFrame(timer);
  timer = requestAnimationFrame(() => {
    document
      .querySelector("#sh12")
      .classList.toggle("scroll", window.scrollY > 50);
  });
};

// toggle
const sh12Toggle = () => {
  const toggleBtns = document.querySelectorAll(".sh12-toggle");
  toggleBtns?.forEach((el) => {
    el.addEventListener("click", () => {
      if (el.parentNode) {
        el.parentNode.classList.toggle("active");
      }
    });
  });
};

// tab
const sh12Tab = () => {
  const tabs = document.querySelectorAll(".sh12-tab li");
  const tabBoxes = document.querySelectorAll(".sh12-tab-box");

  const removeActiveClasses = () => {
    tabs.forEach((tab) => tab.classList.remove("active"));
    tabBoxes.forEach((box) => box.classList.remove("active"));
  };

  tabs.forEach((el, index) => {
    el.addEventListener("click", () => {
      removeActiveClasses();
      el.classList.add("active");
      tabBoxes[index].classList.add("active");
    });
  });
};

const sh12Drop = () => {
  const dropEl = document.querySelectorAll(".sh12-drop");
  dropEl.forEach((el) => {
    const title = el.querySelector(".sh12-drop-title");
    const data = el
      .querySelector("[data-drop].active")
      ?.getAttribute("data-drop");
    const dataFilter = el
      .querySelector("[data-drop].sort")
      ?.getAttribute("data-drop");
    // 데이터가 없을 경우
    if (!data) {
      if (dataFilter) {
        title.textContent = dataFilter;
      }
    } else {
      title.textContent = data;
    }
    title.style.opacity = 1;
  });

  document.addEventListener("click", (e) => {
    document.querySelectorAll(".sh12-drop").forEach((el) => {
      if (el.contains(e.target)) {
        el.classList.toggle("active");
      } else {
        el.classList.remove("active");
      }
    });
  });
};

document.addEventListener("DOMContentLoaded", () => {
  sh12Toggle();
  sh12Tab();
  sh12Drop();

  if (window.scrollY > 50) {
    document.querySelector("#sh12").classList.add("scroll");
  }

  window.addEventListener("scroll", isScroll);
  return () => window.removeEventListener("scroll", isScroll);
});

//select
const changeSortName = () => {
  const select = document.querySelector('[name="sort"]');
  const selectOption = select.querySelector(".sort");
  if (selectOption) {
    selectOption.selected = true;
  }
  select.classList.remove("displaynone");
};
