let randomNumber = Math.floor(Math.random() * 10) + 1;

let input = document.getElementById("input");
let checkBtn = document.getElementById("check");
let againBtn = document.getElementById("again");
let result = document.getElementById("result");

checkBtn.addEventListener("click", function () {
    let userGuess = Number(input.value);

    if (!userGuess) {
        result.textContent = "⛔ Enter a number!";
        result.style.color = "white";
        return;
    }

    if (userGuess === randomNumber) {
        result.textContent = "🎉 Correct Number!";
        result.style.color = "black";
    } else if (userGuess > randomNumber) {
        result.textContent = "📉 Too High!";
        result.style.color = "orange";
    } else {
        result.textContent = "📈 Too Low!";
        result.style.color = "red";
    }
});

againBtn.addEventListener("click", function () {
    randomNumber = Math.floor(Math.random() * 10) + 1;
    input.value = "";
    result.textContent = "🔄 Game Reset! Guess again...";
    result.style.color = "yellow";
});