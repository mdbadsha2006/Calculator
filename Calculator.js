const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    if (button.textContent === "C") {
      display.value = "";
    } else if (button.id === "delete") {
      display.value = display.value.slice(0, -1);
    } else if (button.textContent === "=") {
      let hisab = display.value
        .replaceAll("×", "*")
        .replaceAll("÷", "/")
        .replaceAll("%", "/100");
      try {
        display.value = eval(hisab);
      } catch {
        display.value = "Error";
      }
    } else {
      display.value += button.textContent;
    }
  });
});
