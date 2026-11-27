const btn  = document.getElementById("themeBtn");
const body = document.body;

if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
  btn.textContent = "Light mode";
}

btn.addEventListener("click", function () {
  body.classList.toggle("dark");

  if (body.classList.contains("dark")) {
    btn.textContent = "Light mode";
    localStorage.setItem("theme", "dark");
  } else {
    btn.textContent = "Dark mode";
    localStorage.setItem("theme", "light");
  }
});