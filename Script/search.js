let selecting = "";
var fromLabel = document.querySelector("#fromLabel");
var toLabel = document.querySelector("#toLabel");
var airportModal = document.querySelector("#departureAirport");
var closeBtn = document.querySelector("#closeBtn");
var airportItems = document.querySelectorAll("#airportList li");
var passengerPopup = document.querySelector("#passengerPopup");
var closePassengerBtn = document.querySelector("#closePassengerBtn");
var pickingDate = document.querySelector('#picking-date');
var closePickingDateBtn = document.querySelector('#pick-date-cont-btn');
var first = document.querySelector('#first');
var second = document.querySelector('#second');
var third = document.querySelector('#third');
var fourth = document.querySelector('#fourth');
var firstPlane = document.querySelector('#first .plane');
var secondPlane = document.querySelector('#second .plane');
var thirdPlane = document.querySelector('#third .plane');
var fourthPlane = document.querySelector('#fourth .plane');
// var topPart = document.querySelector('.top-part')

// pen departure 
function openFrom() {
    selecting = "from";
    document.querySelector("#airportPopupTitle").textContent = "Select Departure Airport";
    airportModal.style.display = "block";
    checkCurrent(first);
    showPlane(firstPlane);
    // topPart.style.display= "block";
}

// dest
function openTo() {
    selecting = "to";
    document.querySelector("#airportPopupTitle").textContent = "Select Destination Airport";
    airportModal.style.display = "block";
    checkCurrent(second);
    showPlane(secondPlane);
}

function closePopup() {
    airportModal.style.display = "none";
    passengerPopup.style.display = "none";
    // top.style.display= "none";
}

function uncheckAll() {
    [first, second, third, fourth].forEach(phase => phase.classList.remove('current'));
}

function checkCurrent(phase) {
    uncheckAll();
    phase.classList.add('current');
}

function hideAllPlanes() {
    [firstPlane, secondPlane, thirdPlane, fourthPlane].forEach(plane => plane.classList.add('hidden'));
}

function showPlane(phasePlane) {
    hideAllPlanes();
    phasePlane.classList.remove('hidden');
}

function closePassenger() {
    passengerPopup.style.display = "none";
}

function openPassenger() {
    closePopup();
    passengerPopup.style.display = "block";
    checkCurrent(third);
    showPlane(thirdPlane);
    thirdPlane.style.backgroundColor = 'red';
}

function openPickingDate() {
    closePopup();
    pickingDate.style.display = "block";
    checkCurrent(fourth);
    showPlane(fourthPlane);
}

function closePickingDate() {
    pickingDate.style.display = "none";
}

function handleAirportSelect(element) {
    var selectedName = element.getAttribute("data-name");
    var selectedCode = element.getAttribute("data-code");

    if (selecting === "from") {
        fromLabel.textContent = selectedName + " (" + selectedCode + ")";
        closePopup();
        setTimeout(function () {
            openTo();
        }, 300);
    }
    else if (selecting === "to") {
        toLabel.textContent = selectedName + " (" + selectedCode + ")";
        closePopup();
        setTimeout(function () {
            openPassenger();
        }, 300);
    }
}

fromLabel.parentElement.addEventListener("click", openFrom);
toLabel.parentElement.addEventListener("click", openTo);

closeBtn.addEventListener("click", closePopup);
closePassengerBtn.addEventListener("click", closePassenger);
closePickingDateBtn.addEventListener("click", closePickingDate);

document.querySelector("#passengerContinueBtn").addEventListener("click", openPickingDate);
document.querySelector("#passengerBackBtn").addEventListener("click", closePassenger);

for (var i = 0; i < airportItems.length; i++) {
    airportItems[i].addEventListener("click", function () {
        handleAirportSelect(this);
    });
}