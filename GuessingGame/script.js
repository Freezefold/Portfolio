let randomNumber = Math.floor(Math.random() * 1000) + 1;
let min = document.getElementById("min");
let max = document.getElementById("max");
let instruct = document.getElementById("range");
let attemptsValue = document.getElementById("attempts");
let attempts = attemptsValue.value;

instruct.innerHTML = "Guess a number between" + " " + min.value + " " + "and" + " " + max.value;

function range() {
  if (min.value > max.value) {
    instruct.innerHTML = "Error: Mimimum value is more than the Maximim value.";
    attempts = 0;
    console.log("error! minimum value higher than Maximum value.");
  } else while (randomNumber < min.value || randomNumber > max.value) {
    randomNumber = Math.floor(Math.random() * 1000) + 1;
    instruct.innerHTML = "Guess a number between" + " " + min.value + " " + "and" + " " + max.value;
    attempts = attemptsValue.value;
  }
}

function checkGuess() {
  while (attempts > 0) {
  attempts--;
  const inputElement = document.getElementById("guess");
  const feedbackElement = document.getElementById("feedback");
  const guess = inputElement.value;
  if (guess == randomNumber) {
    attempts = 0;
    feedbackElement.innerHTML = "Congratulations!";
    feedbackElement.style.color = "green";
    break;}
  else if (attempts == 0) {
    feedbackElement.innerHTML = "Out of attempts! The correct number was" + " " + randomNumber;
    feedbackElement.style.color = "red";
    break;
  }
   else if (guess < randomNumber) {
    feedbackElement.innerHTML = "Too low! Try again. Attempts left:" + " " + attempts;
    feedbackElement.style.color = "red";
    break;
  } else {
    feedbackElement.innerHTML = "Too high! Try again. Attempts left:" + " " + attempts;
    feedbackElement.style.color = "red";
    break;
  } 
  }
}

function restart() {
    const inputElement = document.getElementById("guess");
    const feedbackElement = document.getElementById("feedback");
  attempts = attemptsValue.value;
  feedbackElement.style.color = "black";
  feedbackElement.innerHTML = "Number Randomised." + " " + attempts + " " + "attempts remaining. Previous numer was" + " " + randomNumber;
  randomNumber = Math.floor(Math.random() * 1000) + 1;
  range();
}