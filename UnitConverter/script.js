function convert() {
  const inputValue = document.getElementById("userInput").value;
  let unit = document.getElementById("unit").value;
 // const milesToKm = unit === "milesToKm";
 // const celToFah = unit === "celToFah";

  let result = 0;
  let resultString = "";

  if (unit === "milesToKm") {
    result = (inputValue * 1.60934).toFixed(2);
    resultString = inputValue + " miles are " + result + " km";
  } else if (unit === "kmToMiles") {
    result = (inputValue / 1.60934).toFixed(2);
    resultString = inputValue + " Km are " + result + " Miles";
  } else if (unit === "celToFah") {
    result = ((inputValue * 9 / 5) + 32).toFixed(2);
    resultString = inputValue + " Celsius is  " + result + " Fahrenheit";
  } else if (unit === "fahToCel") {
    result = ((inputValue - 32) / 1.8).toFixed(2);
    resultString = inputValue + " Fahrenheit is  " + result + " Celcius";
  }

  const resultElement = document.getElementById("resultElement");
  resultElement.innerHTML = resultString;

  console.log(resultString);
}
