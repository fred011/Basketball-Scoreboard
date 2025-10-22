let homeScore = document.getElementById("home-score");
let awayScore = document.getElementById("away-score");
let resultDisplay = document.getElementById("result");

let homeScoreCount = 0;
let awayScoreCount = 0;

function addHomeOne() {
  homeScoreCount += 1;
  homeScore.textContent = homeScoreCount;
}
function addHomeTwo() {
  homeScoreCount += 2;
  homeScore.textContent = homeScoreCount;
}
function addHomeThree() {
  homeScoreCount += 3;
  homeScore.textContent = homeScoreCount;
}

function addAwayOne() {
  awayScoreCount += 1;
  awayScore.textContent = awayScoreCount;
}
function addAwayTwo() {
  awayScoreCount += 2;
  awayScore.textContent = awayScoreCount;
}
function addAwayThree() {
  awayScoreCount += 3;
  awayScore.textContent = awayScoreCount;
}

function newGame() {
  homeScoreCount = 0;
  awayScoreCount = 0;
  homeScore.textContent = homeScoreCount;
  awayScore.textContent = awayScoreCount;
}

function endGame() {
  alert("The game has ended!");
  if (homeScoreCount > awayScoreCount) {
    resultDisplay.textContent = "Home Team Wins!";
  } else if (awayScoreCount > homeScoreCount) {
    resultDisplay.textContent = "Away Team Wins!";
  } else {
    resultDisplay.textContent = "It's a Tie!";
  }
}
