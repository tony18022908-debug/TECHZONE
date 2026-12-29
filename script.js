// TECHZONE: lọc các bài đánh giá theo danh mục
const filterButtons = document.querySelectorAll(".filter-btn");
const reviewCards = document.querySelectorAll(".review-card");
const emptyState = document.getElementById("emptyState");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;
    let visibleCount = 0;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    reviewCards.forEach((card) => {
      const shouldShow =
        selectedCategory === "all" ||
        card.dataset.category === selectedCategory;

      card.hidden = !shouldShow;
      if (shouldShow) visibleCount++;
    });

    emptyState.hidden = visibleCount !== 0;
  });
});

// Menu điều hướng trên màn hình nhỏ
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});
