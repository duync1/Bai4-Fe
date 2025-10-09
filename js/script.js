let tab_content = document.querySelectorAll(".tab-content");
let list_link = document.querySelector(".links__list");

// convert between 3 tabs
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

tab_content.forEach((content) => content.classList.remove("active"));
Array.from(list_link.children).forEach((tab) =>
  tab.classList.remove("links__item--active")
);

tab_content[0].classList.add("active");
list_link.firstElementChild.classList.add("links__item--active");

//Slider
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

function prevSlide() {
  currentIndex--;
  updateCarousel(true);

  if (currentIndex < visibleItems) {
    setTimeout(() => {
      currentIndex = items.length + visibleItems - 1;
      updateCarousel(false);
    }, 500);
  }
}

function nextSlide() {
  currentIndex++;
  updateCarousel(true);

  if (currentIndex >= items.length + visibleItems) {
    setTimeout(() => {
      currentIndex = visibleItems;
      updateCarousel(false);
    }, 500);
  }
}

nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);

setInterval(nextSlide, 30000);


//filter reviews by rating
const filterBtn = document.getElementById("reviews-filter-btn");
const filterDropdown = document.getElementById("reviews-filter-dropdown");
const filterOptions = document.querySelectorAll(".reviews__filter-option");
const reviews = document.querySelectorAll("#reviews-list .review");

filterBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  filterDropdown.classList.toggle("reviews__filter-dropdown--show");
});

document.addEventListener("click", (e) => {
  if (!filterBtn.contains(e.target) && !filterDropdown.contains(e.target)) {
    filterDropdown.classList.remove("reviews__filter-dropdown--show");
  }
});

filterOptions.forEach((option) => {
  option.addEventListener("click", (e) => {
    e.stopPropagation();
    filterOptions.forEach((opt) =>
      opt.classList.remove("reviews__filter-option--active")
    );
    option.classList.add("reviews__filter-option--active");
    const selectedRating = option.dataset.rating;
    reviews.forEach((review) => {
      const reviewRating = review.dataset.rating;
      if (selectedRating === "all" || reviewRating === selectedRating) {
        review.style.display = "block";
      } else {
        review.style.display = "none";
      }
    });
    filterDropdown.classList.remove("reviews__filter-dropdown--show");
  });
});
filterOptions[0].classList.add("reviews__filter-option--active");
