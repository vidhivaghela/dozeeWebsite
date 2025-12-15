  document.addEventListener("DOMContentLoaded", function () {
    const arrows = document.querySelectorAll(".accordion-header .arrow");

    arrows.forEach(arrow => {
      arrow.addEventListener("click", function (e) {
        e.stopPropagation();

        const currentItem = this.closest(".accordion-item");

        // Close other accordions
        document.querySelectorAll(".accordion-item").forEach(item => {
          if (item !== currentItem) {
            item.classList.remove("active");
          }
        });

        // Toggle current accordion
        currentItem.classList.toggle("active");
      });
    });
  });

  document.querySelectorAll(".header").forEach(header => {
  header.addEventListener("click", () => {
    const item = header.closest(".timeline-item");

    document.querySelectorAll(".timeline-item").forEach(i => {
      if (i !== item) i.classList.remove("active");
    });

    item.classList.toggle("active");
  });
});


const hamburger = document.querySelector(".hamburger");
const menu = document.querySelector(".box1");

hamburger.addEventListener("click", () => {
  menu.classList.toggle("active");
});

