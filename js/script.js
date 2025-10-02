let tab_content = document.querySelectorAll(".tab-content");
let list_link = document.querySelector(".links__list");

Array.from(list_link.children).forEach((item) => {
  item.addEventListener("click", () => {
    Array.from(list_link.children).forEach((tab) =>
      tab.classList.remove("links__item--active")
    );
    tab_content.forEach((content) => content.classList.remove("active"));

    item.classList.add("links__item--active");

    let targetId = item.dataset.target;
    console.log(targetId);
    document.getElementById(targetId).classList.add("active");
  });
});

tab_content[1].classList.add("active");
list_link.firstElementChild.classList.add("links__item--active");

const list = document.querySelector(".related-products__list");
const prevBtn = document.querySelector(".related-products__prev");
const nextBtn = document.querySelector(".related-products__next");

const items = [...list.children];
const visibleItems = 4;

const clonesStart = items.slice(-visibleItems).map((li) => li.cloneNode(true));
const clonesEnd = items.slice(0, visibleItems).map((li) => li.cloneNode(true));

clonesStart.forEach((clone) => list.insertBefore(clone, list.firstChild));
clonesEnd.forEach((clone) => list.appendChild(clone));

let currentIndex = visibleItems;
updateCarousel(false);

function updateCarousel(animate = true) {
  const itemWidth = list.children[0].offsetWidth + 20;
  list.style.transition = animate ? "transform 0.5s ease-in-out" : "none";
  list.style.transform = `translateX(-${currentIndex * itemWidth}px)`;
}

function nextSlide() {
  currentIndex++;
  updateCarousel();
  if (currentIndex >= items.length + visibleItems) {
    setTimeout(() => {
      currentIndex = visibleItems;
      updateCarousel(false);
    }, 500);
  }
}

function prevSlide() {
  currentIndex--;
  updateCarousel();
  if (currentIndex < visibleItems) {
    setTimeout(() => {
      currentIndex = items.length + visibleItems - 1;
      updateCarousel(false);
    }, 500);
  }
}

nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);

setInterval(nextSlide, 30000);
