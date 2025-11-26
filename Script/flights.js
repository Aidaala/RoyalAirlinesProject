const economy = document.querySelectorAll('.economy-flight');
const business = document.querySelectorAll('.business-flight');

function hideAll() {
  for (let i = 0; i < economy.length; i++)
    [economy[i], business[i]].forEach(flight_class => flight_class.classList.add('hide'));
}

function displayClassFlight(flight_class) {
  hideAll();
  flight_class.classList.remove('hide');
}

const viewE = document.querySelectorAll('#view-economy');
for (let i = 0; i < viewE.length; i++)
  viewE[i].addEventListener('click', () => displayClassFlight(economy[i]));

const viewB = document.querySelectorAll('#view-business');
for (let i = 0; i < viewB.length; i++)
  viewB[i].addEventListener('click', () => displayClassFlight(business[i]));

const upgrade = document.querySelectorAll('.upgrade');
for (let i = 0; i < upgrade.length; i++)
  upgrade[i].addEventListener('click', () => displayClassFlight(business[i]));