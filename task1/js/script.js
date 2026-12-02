// Скрипт посадочной страницы: мобильное меню и кнопка «наверх».

// Находим нужные элементы на странице по их классам
let nav = document.querySelector(".nav");             // меню
let menuButton = document.querySelector(".nav__toggle"); // кнопка-«бургер»
let toTopButton = document.querySelector(".to-top");  // кнопка «наверх»

// 1. Клик по бургеру: показать или спрятать меню.
//    classList.toggle добавляет класс, если его нет, и убирает, если есть.
//    В CSS написано: .nav.is-open { display: block; }
menuButton.addEventListener("click", function () {
  nav.classList.toggle("is-open");
});

// 2. Клик по пункту меню: меню закрывается (важно на телефоне)
let links = document.querySelectorAll(".nav a");
for (let i = 0; i < links.length; i++) {
  links[i].addEventListener("click", function () {
    nav.classList.remove("is-open");
  });
}

// 3. При прокрутке: если страницу прокрутили больше чем на 400 px — показываем кнопку «наверх»
window.addEventListener("scroll", function () {
  if (window.scrollY > 400) {
    toTopButton.style.display = "block";
  } else {
    toTopButton.style.display = "none";
  }
});

// 4. Клик по кнопке «наверх»: плавно прокрутить страницу в самое начало
toTopButton.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
