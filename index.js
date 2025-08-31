'use strict';
// Document.querySelector(".message").textContent;

// document.querySelector(".message").textContent = "Correct Number";

// document.querySelector(".guess").value = "23";

let secretNumber = Math.trunc(Math.random() * 20 + 1);
let score = 20;
let highScore = 0;

const displayMessage = function (message) {
    document.querySelector(".message").textContent = message;
};
document.querySelector(".check").addEventListener("click", function () {
    //anyhing you get from input field is normally a sring so you convert to number
    const guess = Number(document.querySelector(".guess").value);
    console.log(guess);
    // when there is  no input
    if (!guess) {
        // document.querySelector(".message").textContent = "No number!";
        displayMessage("No number!");

        //WHEN PLAYER WIN
    } else if (guess === secretNumber) {
        // document.querySelector(".message").textContent = "Welcome my heart desire";
        displayMessage("Welcome my heart desire");

        document.querySelector(".message").style.color = "#3806ee";

        document.querySelector(".number").textContent = secretNumber;

        document.querySelector("body").style.backgroundColor = "#60b347";

        document.querySelector(".number").style.width = "30rem";

        if (score > highScore) {
            highScore = score;
            document.querySelector(".highscore").textContent = highScore;
        }

        // when guess is wrong
    } else if (guess !== secretNumber) {
        if (score > 1) {
            // document.querySelector(".message").textContent = guess > secretNumber ? "Your guess is too high" : "Your guess is too low";
            displayMessage(guess > secretNumber ? "Your guess is too high" : "Your guess is too low");
            score--;
            document.querySelector(".score").textContent = score;
        } else {
            // document.querySelector(".message").textContent = "You lost the game";
            displayMessage("You lost the game");
            document.querySelector(".score").textContent = 0;
        }
    }
    // when guess is too high
    // } else if (guess > secretNumber) {
    //     if (score > 1) {
    //         document.querySelector(".message").textContent = "Your guess is too high";
    //         score--;
    //         document.querySelector(".score").textContent = score;
    //     } else {
    //         document.querySelector(".message").textContent = "You lost the game";
    //         document.querySelector(".score").textContent = 0;
    //     }

    //     // when guess is too low
    // } else if (guess < secretNumber) {
    //     if (score > 1) {
    //         document.querySelector(".message").textContent = "Your guess is too low";
    //         score--;
    //         document.querySelector(".score").textContent = score;
    //     } else {
    //         document.querySelector(".message").textContent = "You lost the game";
    //         document.querySelector(".score").textContent = 0;
    //     }
    // }
});

document.querySelector(".again").addEventListener("click", function () {
    score = 20;
    secretNumber = Math.trunc(Math.random() * 20 + 1);

    // document.querySelector(".message").textContent = "Start Guessing......";
    displayMessage("Start Guessing......");

    document.querySelector(".score").textContent = score;

    document.querySelector(".number").textContent = "?";

    document.querySelector(".guess").value = " ";

    document.querySelector("body").style.backgroundColor = "#222";

    document.querySelector(".number").style.width = "15rem";
})