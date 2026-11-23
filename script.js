const monthElements = document.querySelectorAll('.card-price-monthly');
const yearElements = document.querySelectorAll('.card-price-y');

const priceToggle = document.querySelector('.price-toggle-button');

if(priceToggle) {
   priceToggle.addEventListener("click" , priceChange)
}


function priceChange() {
  monthElements.forEach((element) => {
    element.style.display = element.style.display === "none" ? "block" : "none";
  });

  yearElements.forEach((element) => {
    element.style.display = element.style.display ===  "none" ? "block" : "none";
  })

  priceToggle.classList.toggle("active");
}


function init() {
  monthElements.forEach((element) => {
    element.style.display = "none";
  });

  yearElements.forEach((element) => {
    element.style.display = "block";
  })
}

init();


const themeToggle = document.querySelector('.theme-toggle');

function initTheme() {
  const savedTheme = localStorage.getItem('theme');

  if (savedTheme === 'dark') {
    document.body.classList.add('dark-theme');
    themeToggle.textContent = 'Light Mode';
  }
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');

  const isDark = document.body.classList.contains('dark-theme');

  themeToggle.textContent = isDark ? 'Light Mode' : 'Dark Mode';

  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

initTheme();