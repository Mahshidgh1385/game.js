//Practic Code

// let secretNum = Math.trunc(Math.random() * 20) + 1;

// let score = 20;
// let highscore = 0;

// document.querySelector(".btn-check").addEventListener("click", function () {
//   const guess = Number(document.querySelector(".guess").value);

//   if (!guess) {
//     document.querySelector(".message").textContent = "No Number";
//   }
//   //when player wins
//   else if (guess === secretNum) {
//     document.querySelector(".number").textContent = secretNum;
//     document.querySelector(".message").textContent = "Correct Number✅";
//     document.querySelector("body").style.backgroundColor = "#d155a8";
//     document.querySelector(".number").style.width = "300px";

//     if (score > highscore) {
//       highscore = score;
//       document.querySelector(".highscore").textContent = highscore;
//     }
//   }
//   //when ruess is too high
//   else if (guess > secretNum) {
//     if (score > 1) {
//       document.querySelector(".message").textContent = "Too high!";
//       score--;
//       document.querySelector(".score").textContent = score;
//     } else {
//       document.querySelector(".message").textContent = "You lost the game❗";
//     }
//   }
//   //when ruess is too low
//   else if (guess < secretNum) {
//     if (score > 1) {
//       document.querySelector(".message").textContent = "Too low!";
//       score--;
//       document.querySelector(".score").textContent = score;
//     } else {
//       document.querySelector(".message").textContent = "You lost the game❗";
//     }
//   }
// });

// document.querySelector(".btn-again").addEventListener("click", function () {
//   score = 20;
//   secretNum = Math.trunc(Math.random() * 20) + 1;
//   document.querySelector(".number").textContent = secretNum;
//   document.querySelector(".score").textContent = score;
//   document.querySelector("body").style.backgroundColor = "#222";
//   document.querySelector(".guess").value = "";
//   document.querySelector(".message").textContent = "Srart guessing...";
//   document.querySelector(".number").textContent = "?";
//   document.querySelector(".number").style.width = "150px";
// });

//Mine Code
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

    document.querySelector("body").style.backgroundColor = "#d646a6";

    if (highScore < score) {
      highScore = score;
      document.querySelector(".highscore").textContent = highScore;
    }
  } else if (guess > magicNum) {
    document.querySelector(".message").textContent = "عددت بزرگه!💔";

    if (score > 1) {
      score--;
      document.querySelector(".score").textContent = score;
    } else {
      document.querySelector(".message").textContent = "تو باختی!😥";
      document.querySelector("body").style.backgroundColor = "#e01313";
      document.querySelector(".number").textContent = magicNum;
    }
  } else if (guess < magicNum) {
    document.querySelector(".message").textContent = "عددت کوچیکه!💔";

    if (score > 1) {
      score--;
      document.querySelector(".score").textContent = score;
    } else {
      document.querySelector(".message").textContent = "تو باختی!😥";
      document.querySelector("body").style.backgroundColor = "#e01313";
      document.querySelector(".number").textContent = magicNum;
    }
  }
});
document.querySelector(".btn-again").addEventListener("click", function () {
  score = 20;
  magicNum = Math.trunc(Math.random() * 20) + 1;
  document.querySelector(".number").textContent = secretNum;
  document.querySelector(".score").textContent = score;
  document.querySelector("body").style.backgroundColor = "#222";
  document.querySelector(".guess").value = "";
  document.querySelector(".message").textContent = "Srart guessing...";
  document.querySelector(".number").textContent = "?";
  document.querySelector(".number").style.width = "150px";
  document.querySelector(".highscore").textContent = highScore;
});
