const today = new Date().toISOString().split("T")[0];

//
let boxesContainer = document.querySelector(".boxesContainer");

let challengeDate = new Date();
let lastChallengeCount = 0;
let daysCompletedCount = 0;
let challengeTitle = `Try:NoSmoking🚭`;

let editInputDate = document.querySelector(".editInputDate");

let openInpBtn = document.querySelector(".titleEditBtn");
let closeInpBtn = document.querySelector(".closeModalSectionModal");
let inputsModalSection = document.querySelector(".inputsModalSection");
let inputsModal = document.querySelector(".inputsContainer");

if (localStorage.getItem("daysCompletedCountLS")) {
  daysCompletedCount = localStorage.daysCompletedCountLS;
}

if (localStorage.getItem("challengeTitleLS")) {
  challengeTitle = localStorage.challengeTitleLS;
}

//
//
//
//
//
//
function createBoxes(date, day, dayCount) {
  let box = document.createElement("div"); // Create a div and add a class .box
  box.setAttribute("class", "box");

  let boxLeft = document.createElement("div"); //create a div and add a class .boxLeft
  boxLeft.setAttribute("class", "boxLeft");
  let boxDate = document.createElement("div");
  let boxDay = document.createElement("div");
  boxDate.setAttribute("class", "boxDate");
  boxDay.setAttribute("class", "boxDay");
  boxLeft.appendChild(boxDate);
  boxLeft.appendChild(boxDay);

  boxDate.innerText = date;
  boxDay.innerText = day;

  let boxRight = document.createElement("div"); //create a div and add a class .boxRight
  boxRight.setAttribute("class", "boxRight");
  let dayText = document.createElement("div");
  let dayCountDisplayer = document.createElement("div");
  dayText.setAttribute("class", "dayText");
  dayCountDisplayer.setAttribute("class", "dayCountDisplayer");
  boxRight.appendChild(dayText);
  boxRight.appendChild(dayCountDisplayer);

  dayText.innerText = `Day`;
  dayCountDisplayer.innerText = dayCount;

  //
  //
  //
  //
  box.appendChild(boxLeft); //append both boxLeft and boxRight in the .box element
  box.appendChild(boxRight);

  return box; //return box element
}

function dateFunction(givenDate) {
  // Convert the given date string or object into a Date instance
  let dateObject = new Date(givenDate);

  // Handle invalid date input
  if (isNaN(dateObject)) {
    return "Invalid Date";
  }

  let date = String(dateObject.getDate()).padStart(2, "0"); // Pad the day with leading zero if needed
  let formattedDate = dateObject.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return `${date} ${formattedDate}`;
}

function getDayOfWeek(dateString) {
  const daysOfWeek = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const date = new Date(dateString); // Convert the string to a Date object
  const dayIndex = date.getDay(); // Get the day index (0 for Sunday, 1 for Monday, etc.)

  return daysOfWeek[dayIndex]; // Return the day name
}

function pushBoxEle(startDate) {
  for (let i = 1; i <= 21; i++) {
    //
    boxesContainer.appendChild(
      createBoxes(
        dateFunction(startDate),
        getDayOfWeek(dateFunction(startDate)),
        `${++lastChallengeCount}`
      )
    );
    //
    startDate.setDate(startDate.getDate() + 1);
  }
}
//
//
//
//
//
//
//
function reverseDateFunction(givenString) {
  let parts = givenString.split(" ");
  if (parts.length !== 3) {
    return "Invalid Format";
  }

  let [day, month, year] = parts;

  if (isNaN(day) || isNaN(year)) {
    return "Invalid Format";
  }

  let dateString = `${month} ${day}, ${year}`;
  let dateObject = new Date(dateString);

  if (isNaN(dateObject)) {
    return "Invalid Date";
  }

  return dateObject;
}

//
//
//
//
//
//
//
//

// FUNCTIONS TO OPEN AND CLOSE INPUTS MODAL
openInpBtn.addEventListener("click", openInputsModalSecFunc);
closeInpBtn.addEventListener("click", closeInputsModalSecFunc);
function openInputsModalSecFunc() {
  inputsModal.classList.add("inputsModalActive");
  inputsModalSection.classList.add("inputsModalSectionActive");
  document.body.style.overflow = "hidden";

  let titleInputClass = document.querySelector(".titleInputClass");
  titleInputClass.value = challengeTitle;
}
function closeInputsModalSecFunc() {
  inputsModal.classList.remove("inputsModalActive");

  setTimeout(() => {
    inputsModalSection.classList.remove("inputsModalSectionActive");
  }, 300);

  document.body.style.overflow = "";
}

function dateInputsValueFunc() {
  editInputDate.setAttribute(
    "value",
    reverseDateFunction(challengeStartDate).toLocaleDateString("en-CA")
  );

  editInputDate.max = today;
}
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//

if (daysCompletedCount == 0) {
  pushBoxEle(challengeDate);
} else {
  boxesContainer.innerHTML = localStorage.getItem("boxesContainerLS");
}

let challengeStartDate = document.querySelector(".boxDate").innerHTML;
dateInputsValueFunc();

let generateDatesButton = document.querySelector(".generateDatesButton");
generateDatesButton.addEventListener("click", () => {
  if (daysCompletedCount == 0) {
    challengeDate = new Date(editInputDate.value);
    boxesContainer.innerHTML = "";
    lastChallengeCount = 0;
    pushBoxEle(challengeDate);
    markDaysCompletedTillYesterday();
    //optional
    dateInputsValueFunc();
  } else {
    alertFunc("Challenge already started", "red", 1500, "white");
  }
});

//
//
//
//
let boxes = document.querySelectorAll(".box");
boxesContainer.addEventListener("dblclick", (event) => {
  let box = event.target.closest(".box");
  if (box && boxesContainer.contains(box)) {
    let allPreviousDaysCompleted = true;
    let allBoxes = Array.from(boxesContainer.children);
    let currentIndex = allBoxes.indexOf(box);

    for (i = 0; i < currentIndex; i++) {
      if (!allBoxes[i].classList.contains("dayCompleted")) {
        allPreviousDaysCompleted = false;
        break;
      }
    }

    //
    //
    if (allPreviousDaysCompleted && !box.classList.contains("dayCompleted")) {
      daysCompletedCount++;
      localStorage.setItem("daysCompletedCountLS", daysCompletedCount);
      box.classList.add("dayCompleted");
      navigator.vibrate([20, 120, 10]);
      storeBoxElements();
      extendChallengeFunc();
      buttonBackgroundFunc();
    } else if (box.classList.contains("dayCompleted")) {
      navigator.vibrate([50, 100, 250]);
      alertFunc("Day already completed", "green", 1500, "white");
    } else {
      alertFunc("Complete previous days first", "red", 1500, "white");
    }
  }
  challengeDateInputHide();
  updateDaysOverCount();
});
lastChallengeCount = boxes.length;

//
//
//

function challengeDateInputHide() {
  if (daysCompletedCount > 0) {
    generateDatesButton.classList.add("generateDatesButtonHide");
    generateDatesButton.innerText = "Challenge Start Date";
    // generateDatesButton.disabled = true;

    editInputDate.classList.add("editInputDateActive");
  }
}
challengeDateInputHide();

function updateDaysOverCount() {
  let daysCompletedCountCnt = document.querySelector(".daysCompletedCountCnt");
  daysCompletedCountCnt.innerText = String(daysCompletedCount).padStart(2, "0");
}
updateDaysOverCount();

function storeBoxElements() {
  localStorage.setItem("boxesContainerLS", boxesContainer.innerHTML);
}

let submitBtn = document.querySelector(".inputsContainer button");
function userChallengeTitleFunc() {
  let cTitle = document.querySelector(".cTitle");
  let titleInputClass = document.querySelector(".titleInputClass");

  challengeTitle =
    titleInputClass.value.trim() !== ""
      ? titleInputClass.value
      : challengeTitle;
  cTitle.innerText = challengeTitle;
  localStorage.setItem("challengeTitleLS", challengeTitle);
  closeInputsModalSecFunc();
}
submitBtn.addEventListener("click", userChallengeTitleFunc);
userChallengeTitleFunc();

//
//
function extendChallengeFunc() {
  let extendBtn = document.createElement("div");
  extendBtn.setAttribute("class", "challengeExtendBtn");
  extendBtn.innerText = "Continue..";

  if (daysCompletedCount == boxes.length) {
    document.body.appendChild(extendBtn);

    setTimeout(() => {
      extendBtn.style.transform = "translate(0)";
    }, 1);
  }

  extendBtn.addEventListener("click", () => {
    let fromDate = boxes[boxes.length - 1];
    let lastDivDate = fromDate.querySelector(".boxDate").innerHTML;

    // Convert the date string (e.g., "28 January 2025") to a Date object
    let dateParts = lastDivDate.split(" ");
    let day = parseInt(dateParts[0], 10);
    let month = dateParts[1];
    let year = parseInt(dateParts[2], 10);
    lastDivDate = `${day + 1} ${month} ${year}`;

    pushBoxEle(reverseDateFunction(lastDivDate));
    storeBoxElements();
    extendBtn.style.transform = "translate(100px)";
    alertFunc(`challenge extended for more 21 days`, "green", 2000, "white");

    setTimeout(() => {
      document.body.removeChild(extendBtn);
    }, 100);

    markDaysCompletedTillYesterday();
  });
}
extendChallengeFunc();

function alertFunc(alertContent, color, duration, textColor) {
  let alertsContainer = document.querySelector(".alertsContainer");
  let alertsContainerPara = document.querySelector(".alertsContainer p");

  alertsContainer.classList.add("alertsContainerActive");
  alertsContainer.style.background = color;
  alertsContainer.style.color = textColor;
  alertsContainerPara.innerText = alertContent;

  setTimeout(() => {
    alertsContainer.classList.remove("alertsContainerActive");
    alertsContainer.style.background = "";
    alertsContainer.style.color = "";
    alertsContainerPara.innerText = "";
  }, duration);
}

//
//
//
//
//
//
//
//
let clearStorageButton = document.querySelector(".clearStorage");
clearStorageButton.addEventListener("click", () => {
  localStorage.clear();
  navigator.vibrate(200);

  trashIconStylingsFunc();

  clearStorageButton.style.display = "none";

  let text = document.querySelector(".clearStorage p");
  text.innerText = "Clearing";

  let section = document.querySelector("#boxesSection");
  section.style.scale = ".15";
  section.style.transition = "1s ease";
  setTimeout(() => {
    section.style.transform = "translate(0,400%)";
  }, 400);

  setTimeout(() => {
    document.body.style.display = "none";
    window.location.href = "";
  }, 1200);
});
function trashIconStylingsFunc() {
  let trashContainer = document.querySelector(".trashContainer");
  let trashIcon = document.querySelector(".trash-icon");
  let lid = document.querySelector(".lid");

  trashContainer.classList.add("trashContainerStart");
  trashIcon.classList.add("trashIconStart");
  lid.classList.add("lidStart");

  setTimeout(() => {
    lid.classList.add("lidClose");
  }, 600);
}
let daysOverArray = [];
function markDaysCompletedTillYesterday() {
  let boxes = document.querySelectorAll(".box");

  boxes.forEach((box) => {
    let dateElement = box.querySelector(".boxDate");
    if (!dateElement) return; // Skip if no date element found

    let dateText = dateElement.textContent.trim(); // Get date text
    let parsedDate = parseDate(dateText);

    if (parsedDate && isPastDate(parsedDate)) {
      box.classList.add("dayCompleted"); // Add class if date is past

      daysOverArray.push(box);
      daysCompletedCount = daysOverArray.length;
      console.log(daysOverArray);
    }
  });

  function parseDate(dateStr) {
    const months = {
      january: 0,
      february: 1,
      march: 2,
      april: 3,
      may: 4,
      june: 5,
      july: 6,
      august: 7,
      september: 8,
      october: 9,
      november: 10,
      december: 11,
    };

    let parts = dateStr.toLowerCase().split(" "); // Example: "10 february 2020"
    if (parts.length !== 3) return null; // Invalid format

    let day = parseInt(parts[0], 10);
    let month = months[parts[1]];
    let year = parseInt(parts[2], 10);

    if (isNaN(day) || isNaN(month) || isNaN(year)) return null; // Invalid date

    return new Date(year, month, day);
  }

  function isPastDate(date) {
    let today = new Date();
    today.setHours(0, 0, 0, 0); // Reset time to midnight
    return date < today; // Check if it's before today
  }
  localStorage.setItem("daysCompletedCountLS", daysCompletedCount);
  storeBoxElements();
  window.location.href = "";
}

//
//
//
//
//
//
//
//
function buttonBackgroundFunc() {
  let daysCompletedCnt = document.querySelector(".daysCompletedCnt");
  const maxDays = boxes.length;
  const percentage = (daysCompletedCount / maxDays) * 100;
  daysCompletedCnt.style.background = `linear-gradient(
    to right, 
    #7ee07e80 ${percentage}%, 
    #f3f3f3 ${percentage}%
  )`;
}
buttonBackgroundFunc();
