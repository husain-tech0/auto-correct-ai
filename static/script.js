function enterApp() {
  window.location.href = "/app";
}

const input = document.getElementById("textInput");
const output = document.getElementById("outputText");

let timeout = null;

function correctText() {
  const text = input.value.trim();

  if (text === "") {
    output.textContent = "---";
    return;
  }

  fetch("/correct", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ text: text })
  })
  .then(res => res.json())
  .then(data => {
    output.style.opacity = 0;

    setTimeout(() => {
      output.textContent = data.corrected || "---";
      output.style.opacity = 1;
    }, 200);
  })
  .catch(() => {
    output.textContent = "Error";
  });
}

if (input) {
  input.addEventListener("input", function () {
    clearTimeout(timeout);
    timeout = setTimeout(correctText, 400);
  });

  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      correctText();
    }
  });
}