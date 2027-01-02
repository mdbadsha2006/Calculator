const input = document.querySelector("input");
const btn = document.querySelectorAll("button");

btn.forEach(function (button) {
  button.addEventListener("click", function () {
    if (button.textContent === "C") {
      input.value = "";
    } else if (button.id === "delete") {
      input.value = input.value.slice(0, -1);
    } else if (button.textContent === "=") {
      let hisab = input.value
        .replaceAll("×", "*")
        .replaceAll("÷", "/")
        .replaceAll("%", "/100");
      try {
        input.value = eval(hisab);
      } catch {
        input.value = "Error";
      }
    } else {
      input.value += button.textContent;
    }
  });
});
navigator.serviceWorker.register("sw.js");
