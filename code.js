"use strict";
let magicNum = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highScore = 0;

document.querySelector(".btn-check").addEventListener("click", function () {
  const guess = Number(document.querySelector(".guess").value);

  if (!guess) {
    document.querySelector(".message").textContent = "عددی حدس نزدی!";
    document.querySelector("body").style.backgroundColor = "#e01313";
  } else if (guess === magicNum) {
    document.querySelector(".message").textContent = " درست حدس زدی✅";
    document.querySelector(".number").textContent = magicNum;
    document.querySelector("body").style.backgroundColor = "#db95c4";
    document.querySelector(".number").style.backgroundColor = "#c40684";
    document.querySelector(".guess").style.backgroundColor = "#c40684";

    if (highScore < score) {
      highScore = score;
      document.querySelector(".highscore").textContent = highScore;
    }
  } else if (guess > magicNum) {
    document.querySelector(".message").textContent = "عددت بزرگه💔";

    if (score > 1) {
      score--;
      document.querySelector(".score").textContent = score;
    } else {
      document.querySelector(".message").textContent = "تو باختی😥";
      document.querySelector("body").style.backgroundColor = "#e01313";
      document.querySelector(".number").textContent = magicNum;
    }
  } else if (guess < magicNum) {
    document.querySelector(".message").textContent = "عددت کوچیکه💔";

    if (score > 1) {
      score--;
      document.querySelector(".score").textContent = score;
    } else {
      document.querySelector(".message").textContent = "تو باختی😥";
      document.querySelector("body").style.backgroundColor = "#e01313";
      document.querySelector(".number").textContent = magicNum;
      document.querySelector(".score").textContent = "0";
    }
  }
});

document.querySelector(".btn-again").addEventListener("click", function () {
  score = 20;
  magicNum = Math.trunc(Math.random() * 20) + 1;

  document.querySelector(".score").textContent = score;
  document.querySelector("body").style.backgroundColor = "#222";
  document.querySelector(".guess").value = "";
  document.querySelector(".message").textContent = "Srart guessing...";
  document.querySelector(".number").textContent = "?";
  document.querySelector(".highscore").textContent = highScore;
});
