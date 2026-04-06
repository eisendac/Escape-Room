function checkCode() {
  const l1 = document.getElementById("l1").value.toUpperCase();
  const l2 = document.getElementById("l2").value.toUpperCase();
  const l3 = document.getElementById("l3").value.toUpperCase();

  const code = l1 + l2 + l3;
  const correctCode = "VIV";

  const container = document.querySelector(".container");

  if (code === correctCode) {
    document.getElementById("result").innerText = "Unlocked! ✨";

    container.classList.add("unlock");

    createSparkles();

    setTimeout(() => {
      document.body.innerHTML = `
        <h1 style="text-align:center; font-size:12px; color:#ffe8a3;">
          🎉 You Escaped! 🗝️
        </h1>
      `;
    }, 1200);

  } else {
    document.getElementById("result").innerText = "The lock won’t budge…";

    container.classList.add("shake");
    setTimeout(() => container.classList.remove("shake"), 300);
  }
}

/* Sparkles */
function createSparkles() {
  for (let i = 0; i < 12; i++) {
    const sparkle = document.createElement("div");
    sparkle.classList.add("sparkle");

    sparkle.style.left = "50%";
    sparkle.style.top = "50%";

    sparkle.style.setProperty("--x", (Math.random() * 200 - 100) + "px");
    sparkle.style.setProperty("--y", (Math.random() * 200 - 100) + "px");

    document.body.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 800);
  }
}

/* Auto move */
const inputs = document.querySelectorAll(".letter");

inputs.forEach((input, index) => {
  input.addEventListener("input", () => {
    if (input.value && index < inputs.length - 1) {
      inputs[index + 1].focus();
    }
  });
});