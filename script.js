const filterButtons = document.querySelectorAll(".filter-button");
const reasonCards = document.querySelectorAll(".reason-card");
const itemSlider = document.querySelector("#items");
const itemCount = document.querySelector("#item-count");
const taskCount = document.querySelector("#task-count");

function setFilter(filter) {
  filterButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.filter === filter);
  });

  reasonCards.forEach((card) => {
    const categories = card.dataset.category.split(" ");
    const shouldShow = filter === "all" || categories.includes(filter);
    card.classList.toggle("is-hidden", !shouldShow);
  });
}

function updateTradeMath() {
  const items = Number(itemSlider.value);
  const onlineTasksPerItem = 4;
  itemCount.textContent = items;
  taskCount.textContent = items * onlineTasksPerItem;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => setFilter(button.dataset.filter));
});

itemSlider.addEventListener("input", updateTradeMath);
updateTradeMath();
