script.js
function showWelcome() {
  document.getElementById("welcomeMessage").innerHTML =
    "FitLife Tips is a student website with simple ideas for exercise, healthy habits, and daily movement.";
}

function showWorkoutTip(level) {
  document.getElementById("workoutOutput").innerHTML =
    "You selected: " + level + ". A good plan is to start simple, be consistent, and rest properly.";
}

function showNutritionTip() {
  document.getElementById("nutritionMessage").innerHTML =
    "Simple nutrition tip: drink water, include fruit and vegetables, and aim for balanced meals.";
}

function progressNote() {
  document.getElementById("progressMessage").innerHTML =
    "Tracking your progress can help you stay motivated and notice improvement over time.";
}

function checkForm() {
  let name = document.getElementById("fullname").value;
  if (name === "") {
    alert("Please enter your full name.");
  } else {
    document.getElementById("formMessage").innerHTML =
      "Thank you, " + name + ". Your fitness goals form is ready to submit.";
  }
}

function getLocation() {
  const x = document.getElementById("locationResult");
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(showPosition);
  } else {
    x.innerHTML = "Geolocation is not supported by this browser.";
  }
}

function showPosition(position) {
  document.getElementById("locationResult").innerHTML =
    "Latitude: " + position.coords.latitude +
    "<br>Longitude: " + position.coords.longitude;
}

function overCard(elem) {
  elem.style.border = "3px solid green";
}

function outCard(elem) {
  elem.style.border = "1px solid #c9ddd6";
}

document.addEventListener("click", function () {
  document.body.style.backgroundColor = "#f2f8f5";
});