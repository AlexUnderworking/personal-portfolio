console.log("JavaScript успешно подключён!");

const helloButton = document.getElementById("helloButton");

helloButton.addEventListener("click", function () {
    alert("Добро пожаловать в сказочный мир!");
});
    
const themeButton = document.getElementById("themeButton");

// Загружаем сохранённую тему
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeButton.textContent = "Тёмная тема";
}

// Переключаем тему при нажатии
themeButton.addEventListener("click", function () {
    document.body.classList.toggle("light-theme");

    if (document.body.classList.contains("light-theme")) {
        localStorage.setItem("theme", "light");
        themeButton.textContent = "Тёмная тема";
    } else {
        localStorage.setItem("theme", "dark");
        themeButton.textContent = "Светлая тема";
    }
});