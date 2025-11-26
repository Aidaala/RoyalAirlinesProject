document.addEventListener('DOMContentLoaded', function () {
  // const monthYear = document.querySelector('#month-year');
  // const daysContainer = document.querySelector('#days');
  const prevButton = document.querySelector('#prev');
  const nextButton = document.querySelector('#next');

  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  let currentDate = new Date();
  let today = new Date();

  function renderCalender(date, monthYearId, daysContainerId) {
    const monthYear = document.querySelector(monthYearId);
    const daysContainer = document.querySelector(daysContainerId);

    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const lastDay = new Date(year, month + 1, 0).getDate();
    monthYear.textContent = `${months[month]} ${year}`;
    daysContainer.innerHTML = '';

    const preMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = firstDay; i > 0; i--) {
      const dayDiv = document.createElement('div');
      dayDiv.textContent = preMonthLastDay - i + 1;
      dayDiv.classList.add('fade');
      daysContainer.appendChild(dayDiv);
    }

    // ... (Lines 1-35: Setup and Previous Month Padding are the same)

    const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());

    // --- Drawing Current Month's Days (The Corrected Loop) ---
    for (let i = 1; i <= lastDay; i++) {
      const dayDiv = document.createElement('div');
      dayDiv.textContent = i;
      dayDiv.classList.add('day'); // Default class for interactive days

      // Create a Date object for the day currently being drawn
      const loopDate = new Date(year, month, i);

      // Check if the loop date is TODAY
      if (i === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
        dayDiv.classList.add('today');
      }

      // Check for Past Dates
      // Compare the date being drawn against the start of today
      if (loopDate < todayMidnight) {
        // This date is in the past!
        dayDiv.classList.add('past-date');
        dayDiv.classList.remove('day'); // Remove interactive class
      }
      
      daysContainer.appendChild(dayDiv);
    }
// ... (Trailing Padding is the same)

    // for (let i = 1; i <= lastDay; i++) {
    //   const dayDiv = document.createElement('div');
    //   dayDiv.textContent = i;
    //   if (i === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
    //     dayDiv.classList.add('today');
    //   }
    //   daysContainer.appendChild(dayDiv);
    // }

    const nextMonthStartDay = 7 - new Date(year, month + 1, 0).getDay() - 1;
    for (let i = 1; i <= nextMonthStartDay; i++) {
      const dayDiv = document.createElement('div');
      dayDiv.textContent = i;
      dayDiv.classList.add('fade');
      daysContainer.appendChild(dayDiv);
    }
  }

  function renderThreeCalendars() {
    // Calendar 1: Current month (0 months offset)
    // Create a NEW Date object (clone) to avoid modifying the original currentDate
    const month1 = new Date(currentDate);
    renderCalender(month1, '#month-year-1', '#days-1');

    // Calendar 2: Next month (+1 month offset)
    const month2 = new Date(currentDate);
    month2.setMonth(month2.getMonth() + 1); // Increment this specific date instance
    renderCalender(month2, '#month-year-2', '#days-2');

    // Calendar 3: Two months ahead (+2 months offset)
    const month3 = new Date(currentDate);
    month3.setMonth(month3.getMonth() + 2); // Increment this specific date instance
    renderCalender(month3, '#month-year-3', '#days-3');
  }

  prevButton.addEventListener('click', function () {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderThreeCalendars();
  })

  nextButton.addEventListener('click', function () {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderThreeCalendars();
  })

  renderThreeCalendars();
})