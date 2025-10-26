// ================== MOCK DATA ==================
const mockData = {
    volunteer: { name: "David", welcomeMessage: "Welcome back, David! Thank you for your dedication to feeding those in need." },
    stats: [
        { title: "Total Shifts", value: "28", change: "+3 this month" },
        { title: "Hours Volunteered", value: "84", change: "+9 this month" },
        { title: "Amount Earned", value: "$420", change: "+$45 this month" },
        { title: "People Fed", value: "560", change: "+60 this month" }
    ],
    upcomingShifts: [
        { title: "Food Delivery - Central Hub", time: "Today, 2:00 PM - 5:00 PM", location: "1234 Main St, Chennai", status: "Confirmed" },
        { title: "Meal Preparation - North Hub", time: "Tomorrow, 9:00 AM - 12:00 PM", location: "567 Park Avenue, Chennai", status: "Pending" },
        { title: "Food Collection - East Hub", time: "June 18, 1:00 PM - 4:00 PM", location: "890 Beach Road, Chennai", status: "Pending" }
    ],
    hubs: [
        { name: "Central Hub", address: "1234 Main St, Chennai" },
        { name: "North Hub", address: "567 Park Avenue, Chennai" },
        { name: "East Hub", address: "890 Beach Road, Chennai" }
    ],
    availableShifts: [
        { title: "Food Delivery - Central Hub", time: "Today, 3:00 PM - 6:00 PM", location: "1234 Main St, Chennai", status: "Pending" },
        { title: "Meal Preparation - North Hub", time: "Tomorrow, 10:00 AM - 1:00 PM", location: "567 Park Avenue, Chennai", status: "Confirmed" }
    ],
    shiftSummary: [
        { date: "Jun 15, 2:00 PM", hub: "Central", task: "Food Delivery", amount: "$45", status: "Confirmed" },
        { date: "Jun 16, 9:00 AM", hub: "North", task: "Meal Preparation", amount: "$36", status: "Confirmed" },
        { date: "Jun 18, 1:00 PM", hub: "East", task: "Food Collection", amount: "$42", status: "Pending" }
    ]
};

// ================== NAVBAR DATE/TIME ==================
function updateDateTime() {
    const now = new Date();
    document.getElementById('currentDateTime').textContent = now.toLocaleString();
}
setInterval(updateDateTime, 1000);
updateDateTime();

// ================== RENDER FUNCTIONS ==================
function renderStats(stats) {
    const container = document.getElementById('statsContainer');
    container.innerHTML = '';
    stats.forEach(stat => {
        const card = document.createElement('div');
        card.className = 'stat-card';
        card.innerHTML = `<h3><i style="color: #ffb300ff;text-shadow: 3px 3px 3px rgba(241, 197, 109, 0.5);" class="fa-regular fa-clock"></i> ${stat.title}</h3>
                            
                          <div class="value">${stat.value}</div>
                          <div class="change">${stat.change}</div>`;
        container.appendChild(card);
    });
}

function renderUpcomingShifts(shifts) {
    const container = document.getElementById('upcomingShifts');
    container.innerHTML = '';
    shifts.forEach(shift => {
        const card = document.createElement('div');
        card.className = 'shift-card';
        card.innerHTML = `
            <h4><i style="color: #3498db;" class="fa-regular fa-clipboard"></i> ${shift.title}</h4>
            <small><i style="color: #f1de49ff;" class="fa-regular fa-clock"></i> ${shift.time}</small>
            <small><i style="color: #f7d92bff;" class="fa-solid fa-location-dot"></i> ${shift.location}</small>
            <small>Status: <span class="status ${shift.status.toLowerCase()}">${shift.status}</span></small>
            <button class="view-btn"><i class="fa-regular fa-eye"></i> View Details</button>
        `;
        container.appendChild(card);
    });
}


  const hubs = [
      { name: "North Hub", address: "North Street, Chennai", lat: 13.12, lng: 80.29 },
      { name: "East Hub", address: "East Avenue, Chennai", lat: 13.07, lng: 80.28 },
      { name: "South Hub", address: "South Road, Chennai", lat: 12.95, lng: 80.22 },
    ];

    let map;        // To hold map instance
    let markers = {}; // To hold markers by hub name
    let infoWindows = {}; // To hold info windows by hub name

    // Render the list of hubs
    function renderHubLocations(hubs) {
      const container = document.getElementById('hubLocations');
      container.innerHTML = '';

      hubs.forEach(hub => {
        const item = document.createElement('div');
        item.className = 'hub-item';
        item.style.marginTop = "8px";
        item.style.marginBottom = "8px";
        item.style.padding = "8px";
        item.style.background = "#f1f6da";
        item.style.borderRadius = "8px";
        item.innerHTML = `<i  class="fa-solid fa-location-dot"></i> <strong>${hub.name}</strong> - ${hub.address}`;
        item.addEventListener("click", () => focusOnHub(hub.name));
        container.appendChild(item);
      });
    }

    // Initialize Google Map
    function initMap() {
      const defaultLocation = { lat: 13.0827, lng: 80.2707 }; // Chennai center
      map = new google.maps.Map(document.getElementById("map"), {
        zoom: 11,
        center: defaultLocation,
      });

      hubs.forEach(hub => {
        const marker = new google.maps.Marker({
          position: { lat: hub.lat, lng: hub.lng },
          map: map,
          title: hub.name,
        });

        const infoWindow = new google.maps.InfoWindow({
          content: `<strong>${hub.name}</strong><br>${hub.address}`,
        });

        marker.addListener("click", () => {
          infoWindow.open(map, marker);
        });

        // Store marker and infoWindow for later use
        markers[hub.name] = marker;
        infoWindows[hub.name] = infoWindow;
      });

      renderHubLocations(hubs);
    }

    // Focus map when a hub in list is clicked
    function focusOnHub(hubName) {
      const marker = markers[hubName];
      const infoWindow = infoWindows[hubName];
      if (marker && infoWindow) {
        map.panTo(marker.getPosition());
        map.setZoom(14);
        infoWindow.open(map, marker);
      }
    }

function renderAvailableShifts(shifts) {
    const container = document.getElementById('availableShifts');
    container.innerHTML = '';
    shifts.forEach(shift => {
        const card = document.createElement('div');
        card.className = 'shift-card';
        card.innerHTML = `
            <h4><i class="fa-regular fa-clipboard"></i> ${shift.title}</h4>
            <small><i class="fa-regular fa-clock"></i> ${shift.time}</small>
            <small> ${shift.location}</small>
            <small>Status: <span class="status ${shift.status.toLowerCase()}">${shift.status}</span></small>
            <button class="select-btn"><i class="fa-regular fa-hand-point-up"></i> Select Shift</button>
        `;
        container.appendChild(card);
        card.querySelector('.select-btn').addEventListener('click', () => {
            alert(`Selected shift: ${shift.title}`);
        });
    });
}

function renderShiftSummary(shifts) {
    const tbody = document.getElementById('shiftSummaryTable');
    tbody.innerHTML = '';
    shifts.forEach(shift => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${shift.date}</td>
            <td>${shift.hub}</td>
            <td>${shift.task}</td>
            <td>${shift.amount}</td>
            <td><span class="status ${shift.status.toLowerCase()}">${shift.status}</span></td>
        `;
        tbody.appendChild(row);
    });
}

// ================== IMPACT CHART ==================
function renderImpactChart() {
    const ctx = document.getElementById('impactChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ["Week 1","Week 2","Week 3","Week 4"],
            datasets: [
                { label: "Hours Volunteered", data: [10, 15, 20, 25], borderColor: "#3498db", fill: false },
                { label: "People Fed", data: [50, 80, 120, 150], borderColor: "#2ecc71", fill: false }
            ]
        },
        options: { responsive: true, plugins: { legend: { position: 'top' } } }
    });
}
const assignedDates = ["2025-10-10", "2025-10-12"]; // Example: dates with volunteer shifts const availableDates = ["2025-10-11", "2025-10-13", "2025-10-14"]; // Example: dates with available shifts let currentMonth = new Date().getMonth(); let currentYear = new Date().getFullYear(); function renderCalendar(month, year) { const calendar = document.getElementById('calendar'); calendar.innerHTML = ''; // Header with month and navigation const header = document.createElement('div'); header.className = 'calendar-header'; const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"]; header.innerHTML = <button id="prevMonth">&lt;</button> <span>${monthNames[month]} ${year}</span> <button id="nextMonth">&gt;</button> ; calendar.appendChild(header); document.getElementById('prevMonth').addEventListener('click', () => { currentMonth--; if(currentMonth < 0){ currentMonth = 11; currentYear--; } renderCalendar(currentMonth, currentYear); }); document.getElementById('nextMonth').addEventListener('click', () => { currentMonth++; if(currentMonth > 11){ currentMonth = 0; currentYear++; } renderCalendar(currentMonth, currentYear); }); // Weekdays row const weekdays = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]; weekdays.forEach(day => { const dayElem = document.createElement('div'); dayElem.textContent = day; dayElem.style.fontWeight = 'bold'; calendar.appendChild(dayElem); }); // First day of month const firstDay = new Date(year, month, 1).getDay(); const daysInMonth = new Date(year, month+1, 0).getDate(); // Empty cells for previous month for(let i=0;i<firstDay;i++){ const emptyCell = document.createElement('div'); calendar.appendChild(emptyCell); } // Days for(let day=1; day<=daysInMonth; day++){ const dateStr = ${year}-${String(month+1).padStart(2,'0')}-${String(day).padStart(2,'0')}; const dayElem = document.createElement('div'); dayElem.className = 'calendar-day'; dayElem.textContent = day; if(assignedDates.includes(dateStr)) dayElem.classList.add('assigned'); else if(availableDates.includes(dateStr)) dayElem.classList.add('available'); dayElem.addEventListener('click', () => { // Remove previous selection document.querySelectorAll('.calendar-day.selected').forEach(el => el.classList.remove('selected')); dayElem.classList.add('selected'); // Filter available shifts for this date filterAvailableShifts(dateStr); }); calendar.appendChild(dayElem); } } function filterAvailableShifts(selectedDate) { const filteredShifts = mockData.availableShifts.filter(shift => { // For demo, we assume all availableShifts are for this month // In real implementation, check shift.date return true; }); renderAvailableShifts(filteredShifts); }
const availableDates = ["2025-10-11", "2025-10-13", "2025-10-14"]; // Example: dates with available shifts
let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();

function renderCalendar(month, year) {
    const calendar = document.getElementById('calendar');
    calendar.innerHTML = '';

    // Header with month and navigation
    const header = document.createElement('div');
    header.className = 'calendar-header';
    const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    header.innerHTML = `<button id="prevMonth">&lt;</button> <span>${monthNames[month]} ${year}</span> <button id="nextMonth">&gt;</button>`;
    calendar.appendChild(header);

    document.getElementById('prevMonth').addEventListener('click', () => {
        currentMonth--;
        if(currentMonth < 0){
            currentMonth = 11;
            currentYear--;
        }
        renderCalendar(currentMonth, currentYear);
    });

    document.getElementById('nextMonth').addEventListener('click', () => {
        currentMonth++;
        if(currentMonth > 11){
            currentMonth = 0;
            currentYear++;
        }
        renderCalendar(currentMonth, currentYear);
    });

    // Weekdays row
    const weekdays = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
    weekdays.forEach(day => {
        const dayElem = document.createElement('div');
        dayElem.textContent = day;
        dayElem.style.fontWeight = 'bold';
        calendar.appendChild(dayElem);
    });

    // First day of month
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month+1, 0).getDate();

    // Empty cells for previous month
    for(let i=0;i<firstDay;i++){
        const emptyCell = document.createElement('div');
        calendar.appendChild(emptyCell);
    }

    // Days
    for(let day=1; day<=daysInMonth; day++){
        const dateStr = `${year}-${String(month+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
        const dayElem = document.createElement('div');
        dayElem.className = 'calendar-day';
        dayElem.textContent = day;

        if(assignedDates.includes(dateStr)) dayElem.classList.add('assigned');
        else if(availableDates.includes(dateStr)) dayElem.classList.add('available');

        dayElem.addEventListener('click', () => {
            // Remove previous selection
            document.querySelectorAll('.calendar-day.selected').forEach(el => el.classList.remove('selected'));
            dayElem.classList.add('selected');

            // Filter available shifts for this date
            filterAvailableShifts(dateStr);
        });

        calendar.appendChild(dayElem);
    }
}

function filterAvailableShifts(selectedDate) {
    const filteredShifts = mockData.availableShifts.filter(shift => {
        // For demo, we assume all availableShifts are for this month
        // In real implementation, check shift.date
        return true;
    });
    renderAvailableShifts(filteredShifts);
}

// ================== INITIALIZATION ==================
document.addEventListener('DOMContentLoaded', () => {
    renderStats(mockData.stats);
    renderUpcomingShifts(mockData.upcomingShifts);
    renderHubLocations(mockData.hubs);
    renderAvailableShifts(mockData.availableShifts);
    renderShiftSummary(mockData.shiftSummary);
    renderImpactChart();
    renderCalendar(currentMonth, currentYear);
    initMap();
});
