// ==========================================
// RAILWAY RESERVATION SYSTEM - LOGIC
// ==========================================

// --- 1. SAMPLE DATASETS ---

const STATIONS = [
    { name: "Chennai Central", code: "MAS" },
    { name: "Bengaluru", code: "SBC" },
    { name: "Hyderabad", code: "HYB" },
    { name: "Mumbai", code: "CSTM" },
    { name: "Delhi", code: "NDLS" }
];

const TRAINS = [
    {
        trainNo: "12952",
        trainName: "Rajdhani Express",
        from: "Delhi",
        to: "Mumbai",
        fromCode: "NDLS",
        toCode: "CSTM",
        deptTime: "16:55",
        arrTime: "08:35",
        duration: "15h 40m",
        type: "Rajdhani Superfast",
        classes: {
            "Sleeper": 850,
            "3A": 2100,
            "2A": 2800,
            "1A": 4200,
            "Chair Car": 1200
        },
        runsOn: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        schedule: [
            { stopNo: 1, name: "Delhi", code: "NDLS", arr: "Source", dept: "16:55", halt: "--", day: 1 },
            { stopNo: 2, name: "Kota Jn", code: "KOTA", arr: "20:30", dept: "20:40", halt: "10 mins", day: 1 },
            { stopNo: 3, name: "Ratlam Jn", code: "RTM", arr: "23:57", dept: "00:02", halt: "5 mins", day: 1 },
            { stopNo: 4, name: "Vadodara Jn", code: "BRC", arr: "03:40", dept: "03:50", halt: "10 mins", day: 2 },
            { stopNo: 5, name: "Surat", code: "ST", arr: "05:13", dept: "05:18", halt: "5 mins", day: 2 },
            { stopNo: 6, name: "Mumbai Central", code: "CSTM", arr: "08:35", dept: "Destination", halt: "--", day: 2 }
        ]
    },
    {
        trainNo: "12951",
        trainName: "Rajdhani Express",
        from: "Mumbai",
        to: "Delhi",
        fromCode: "CSTM",
        toCode: "NDLS",
        deptTime: "17:00",
        arrTime: "08:40",
        duration: "15h 40m",
        type: "Rajdhani Superfast",
        classes: {
            "Sleeper": 850,
            "3A": 2100,
            "2A": 2800,
            "1A": 4200,
            "Chair Car": 1200
        },
        runsOn: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        schedule: [
            { stopNo: 1, name: "Mumbai Central", code: "CSTM", arr: "Source", dept: "17:00", halt: "--", day: 1 },
            { stopNo: 2, name: "Surat", code: "ST", arr: "20:15", dept: "20:20", halt: "5 mins", day: 1 },
            { stopNo: 3, name: "Vadodara Jn", code: "BRC", arr: "21:40", dept: "21:50", halt: "10 mins", day: 1 },
            { stopNo: 4, name: "Ratlam Jn", code: "RTM", arr: "01:30", dept: "01:35", halt: "5 mins", day: 2 },
            { stopNo: 5, name: "Kota Jn", code: "KOTA", arr: "04:40", dept: "04:50", halt: "10 mins", day: 2 },
            { stopNo: 6, name: "Delhi", code: "NDLS", arr: "08:40", dept: "Destination", halt: "--", day: 2 }
        ]
    },
    {
        trainNo: "12028",
        trainName: "Shatabdi Express",
        from: "Bengaluru",
        to: "Chennai Central",
        fromCode: "SBC",
        toCode: "MAS",
        deptTime: "06:00",
        arrTime: "11:00",
        duration: "5h 00m",
        type: "Shatabdi Express",
        classes: {
            "Chair Car": 950,
            "1A": 1850
        },
        runsOn: ["Mon", "Wed", "Thu", "Fri", "Sat", "Sun"],
        schedule: [
            { stopNo: 1, name: "Bengaluru City", code: "SBC", arr: "Source", dept: "06:00", halt: "--", day: 1 },
            { stopNo: 2, name: "Bengaluru Cantt", code: "BNC", arr: "06:10", dept: "06:12", halt: "2 mins", day: 1 },
            { stopNo: 3, name: "Jolarpettai", code: "JTJ", arr: "08:13", dept: "08:15", halt: "2 mins", day: 1 },
            { stopNo: 4, name: "Katpadi Jn", code: "KPD", arr: "09:23", dept: "09:25", halt: "2 mins", day: 1 },
            { stopNo: 5, name: "Chennai Central", code: "MAS", arr: "11:00", dept: "Destination", halt: "--", day: 1 }
        ]
    },
    {
        trainNo: "12027",
        trainName: "Shatabdi Express",
        from: "Chennai Central",
        to: "Bengaluru",
        fromCode: "MAS",
        toCode: "SBC",
        deptTime: "17:30",
        arrTime: "22:25",
        duration: "4h 55m",
        type: "Shatabdi Express",
        classes: {
            "Chair Car": 950,
            "1A": 1850
        },
        runsOn: ["Mon", "Wed", "Thu", "Fri", "Sat", "Sun"],
        schedule: [
            { stopNo: 1, name: "Chennai Central", code: "MAS", arr: "Source", dept: "17:30", halt: "--", day: 1 },
            { stopNo: 2, name: "Katpadi Jn", code: "KPD", arr: "18:58", dept: "19:00", halt: "2 mins", day: 1 },
            { stopNo: 3, name: "Jolarpettai", code: "JTJ", arr: "20:18", dept: "20:20", halt: "2 mins", day: 1 },
            { stopNo: 4, name: "Bengaluru Cantt", code: "BNC", arr: "22:05", dept: "22:07", halt: "2 mins", day: 1 },
            { stopNo: 5, name: "Bengaluru City", code: "SBC", arr: "22:25", dept: "Destination", halt: "--", day: 1 }
        ]
    },
    {
        trainNo: "12760",
        trainName: "Charminar Express",
        from: "Hyderabad",
        to: "Chennai Central",
        fromCode: "HYB",
        toCode: "MAS",
        deptTime: "18:00",
        arrTime: "08:15",
        duration: "14h 15m",
        type: "Superfast Express",
        classes: {
            "Sleeper": 450,
            "3A": 1100,
            "2A": 1600,
            "1A": 2500
        },
        runsOn: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        schedule: [
            { stopNo: 1, name: "Hyderabad Decan", code: "HYB", arr: "Source", dept: "18:00", halt: "--", day: 1 },
            { stopNo: 2, name: "Secunderabad Jn", code: "SC", arr: "18:20", dept: "18:25", halt: "5 mins", day: 1 },
            { stopNo: 3, name: "Kazipet Jn", code: "KZJ", arr: "20:08", dept: "20:10", halt: "2 mins", day: 1 },
            { stopNo: 4, name: "Warangal", code: "WL", arr: "20:23", dept: "20:25", halt: "2 mins", day: 1 },
            { stopNo: 5, name: "Vijayawada Jn", code: "BZA", arr: "23:55", dept: "00:05", halt: "10 mins", day: 1 },
            { stopNo: 6, name: "Tenali Jn", code: "TEL", arr: "00:33", dept: "00:35", halt: "2 mins", day: 2 },
            { stopNo: 7, name: "Ongole", code: "OGL", arr: "02:03", dept: "02:05", halt: "2 mins", day: 2 },
            { stopNo: 8, name: "Nellore", code: "NLR", arr: "03:28", dept: "03:30", halt: "2 mins", day: 2 },
            { stopNo: 9, name: "Chennai Central", code: "MAS", arr: "08:15", dept: "Destination", halt: "--", day: 2 }
        ]
    },
    {
        trainNo: "12786",
        trainName: "Kacheguda Express",
        from: "Bengaluru",
        to: "Hyderabad",
        fromCode: "SBC",
        toCode: "HYB",
        deptTime: "18:20",
        arrTime: "05:40",
        duration: "11h 20m",
        type: "Superfast Express",
        classes: {
            "Sleeper": 400,
            "3A": 1050,
            "2A": 1500,
            "1A": 2400
        },
        runsOn: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        schedule: [
            { stopNo: 1, name: "Bengaluru City", code: "SBC", arr: "Source", dept: "18:20", halt: "--", day: 1 },
            { stopNo: 2, name: "Hindupur", code: "HUP", arr: "19:58", dept: "20:00", halt: "2 mins", day: 1 },
            { stopNo: 3, name: "Dharmavaram Jn", code: "DMM", arr: "21:38", dept: "21:40", halt: "2 mins", day: 1 },
            { stopNo: 4, name: "Anantapur", code: "ATP", arr: "22:13", dept: "22:15", halt: "2 mins", day: 1 },
            { stopNo: 5, name: "Dhone Jn", code: "DHNE", arr: "00:40", dept: "00:45", halt: "5 mins", day: 2 },
            { stopNo: 6, name: "Kurnool City", code: "KRNT", arr: "01:38", dept: "01:40", halt: "2 mins", day: 2 },
            { stopNo: 7, name: "Mahbubnagar", code: "MBNR", arr: "03:38", dept: "03:40", halt: "2 mins", day: 2 },
            { stopNo: 8, name: "Kacheguda (Hyd)", code: "HYB", arr: "05:40", dept: "Destination", halt: "--", day: 2 }
        ]
    },
    {
        trainNo: "12628",
        trainName: "Karnataka Express",
        from: "Delhi",
        to: "Bengaluru",
        fromCode: "NDLS",
        toCode: "SBC",
        deptTime: "20:20",
        arrTime: "13:40",
        duration: "41h 20m",
        type: "Superfast Express",
        classes: {
            "Sleeper": 850,
            "3A": 2200,
            "2A": 3100,
            "1A": 5200
        },
        runsOn: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        schedule: [
            { stopNo: 1, name: "Delhi", code: "NDLS", arr: "Source", dept: "20:20", halt: "--", day: 1 },
            { stopNo: 2, name: "Agra Cantt", code: "AGC", arr: "22:48", dept: "22:50", halt: "2 mins", day: 1 },
            { stopNo: 3, name: "Bhopal Jn", code: "BPL", arr: "06:25", dept: "06:30", halt: "5 mins", day: 2 },
            { stopNo: 4, name: "Itarsi Jn", code: "ET", arr: "08:10", dept: "08:20", halt: "10 mins", day: 2 },
            { stopNo: 5, name: "Bhusaval Jn", code: "BSL", arr: "13:15", dept: "13:20", halt: "5 mins", day: 2 },
            { stopNo: 6, name: "Manmad Jn", code: "MMR", arr: "15:55", dept: "16:00", halt: "5 mins", day: 2 },
            { stopNo: 7, name: "Pune Jn", code: "PUNE", arr: "21:30", dept: "21:45", halt: "15 mins", day: 2 },
            { stopNo: 8, name: "Dharmavaram Jn", code: "DMM", arr: "11:28", dept: "11:30", halt: "2 mins", day: 3 },
            { stopNo: 9, name: "Bengaluru City", code: "SBC", arr: "13:40", dept: "Destination", halt: "--", day: 3 }
        ]
    },
    {
        trainNo: "12622",
        trainName: "Tamil Nadu Express",
        from: "Delhi",
        to: "Chennai Central",
        fromCode: "NDLS",
        toCode: "MAS",
        deptTime: "22:05",
        arrTime: "06:15",
        duration: "32h 10m",
        type: "Superfast Express",
        classes: {
            "Sleeper": 780,
            "3A": 2000,
            "2A": 2900,
            "1A": 4900
        },
        runsOn: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        schedule: [
            { stopNo: 1, name: "Delhi", code: "NDLS", arr: "Source", dept: "22:05", halt: "--", day: 1 },
            { stopNo: 2, name: "Agra Cantt", code: "AGC", arr: "00:43", dept: "00:45", halt: "2 mins", day: 2 },
            { stopNo: 3, name: "Gwalior", code: "GWL", arr: "02:08", dept: "02:10", halt: "2 mins", day: 2 },
            { stopNo: 4, name: "Jhansi Jn", code: "VGLJ", arr: "03:35", dept: "03:43", halt: "8 mins", day: 2 },
            { stopNo: 5, name: "Bhopal Jn", code: "BPL", arr: "07:55", dept: "08:00", halt: "5 mins", day: 2 },
            { stopNo: 6, name: "Itarsi Jn", code: "ET", arr: "09:35", dept: "09:40", halt: "5 mins", day: 2 },
            { stopNo: 7, name: "Nagpur", code: "NGP", arr: "15:05", dept: "15:10", halt: "5 mins", day: 2 },
            { stopNo: 8, name: "Vijayawada Jn", code: "BZA", arr: "23:45", dept: "23:55", halt: "10 mins", day: 2 },
            { stopNo: 9, name: "Chennai Central", code: "MAS", arr: "06:15", dept: "Destination", halt: "--", day: 3 }
        ]
    }
];

// --- 2. APPLICATION STATE ---
let state = {
    currentTab: "home",
    bookings: [],
    selectedTrain: null,
    searchParams: {
        from: "",
        to: "",
        date: "",
        bookingClass: "",
        passengerCount: 1
    },
    cancellationPnr: null
};

// --- 3. INITIALIZATION AND ROUTING ---

document.addEventListener("DOMContentLoaded", () => {
    // Load bookings from LocalStorage
    initBookings();
    
    // Set up navigation tab listeners
    const navItems = document.querySelectorAll(".nav-item");
    navItems.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            const tabId = item.getAttribute("data-tab");
            switchTab(tabId);
        });
    });

    document.getElementById("logo-home").addEventListener("click", () => {
        switchTab("home");
    });

    // Mobile navigation menu toggle
    const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
    const navMenu = document.querySelector(".nav-menu");
    mobileMenuBtn.addEventListener("click", () => {
        navMenu.classList.toggle("open");
        const isOpen = navMenu.classList.contains("open");
        mobileMenuBtn.innerHTML = isOpen ? `<i data-lucide="x"></i>` : `<i data-lucide="menu"></i>`;
        lucide.createIcons();
    });

    // Close menu when clicking items on mobile
    document.querySelectorAll(".nav-item").forEach(item => {
        item.addEventListener("click", () => {
            navMenu.classList.remove("open");
            mobileMenuBtn.innerHTML = `<i data-lucide="menu"></i>`;
            lucide.createIcons();
        });
    });

    // Set Date pickers' min attribute to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById("qs-date").setAttribute("min", today);
    document.getElementById("book-date").setAttribute("min", today);
    // Set default date values to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];
    document.getElementById("qs-date").value = tomorrowStr;
    document.getElementById("book-date").value = tomorrowStr;

    // Set up Form Submit Handlers
    document.getElementById("quick-search-form").addEventListener("submit", handleQuickSearch);
    document.getElementById("book-search-form").addEventListener("submit", handleMainSearch);
    document.getElementById("pnr-search-form").addEventListener("submit", handlePnrSearch);
    document.getElementById("passenger-details-form").addEventListener("submit", handleBookingConfirm);
    document.getElementById("contact-form").addEventListener("submit", handleContactSubmit);

    // Modal Close buttons
    document.getElementById("close-booking-modal").addEventListener("click", closeBookingModal);
    document.getElementById("cancel-booking-btn").addEventListener("click", closeBookingModal);
    document.getElementById("close-cancel-modal").addEventListener("click", closeCancelConfirmModal);
    document.getElementById("keep-booking-btn").addEventListener("click", closeCancelConfirmModal);
    document.getElementById("confirm-cancellation-btn").addEventListener("click", executeTicketCancellation);
    
    document.getElementById("success-pnr-check-btn").addEventListener("click", () => {
        const pnr = document.getElementById("success-pnr-value").innerText;
        document.getElementById("success-modal").classList.add("hidden");
        switchTab("pnr");
        document.getElementById("pnr-number-input").value = pnr;
        checkPnrStatus(pnr);
    });

    document.getElementById("success-close-btn").addEventListener("click", () => {
        document.getElementById("success-modal").classList.add("hidden");
        switchTab("bookings");
    });

    // Initialize schedule dropdown and details
    initScheduleDropdown();

    // Render icons
    lucide.createIcons();
});

// --- 4. CORE ROUTING & VIEW CONTROLLER ---

function switchTab(tabId) {
    state.currentTab = tabId;
    
    // Update navigation active states
    document.querySelectorAll(".nav-item").forEach(item => {
        if (item.getAttribute("data-tab") === tabId) {
            item.classList.add("active");
        } else {
            item.classList.remove("active");
        }
    });

    // Update active tab pane display
    document.querySelectorAll(".tab-pane").forEach(pane => {
        if (pane.id === `tab-${tabId}`) {
            pane.classList.add("active");
        } else {
            pane.classList.remove("active");
        }
    });

    // Scroll to top of the page smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Handle view specific updates
    if (tabId === 'bookings') {
        renderBookingsDashboard();
    }
}

// --- 5. BOOKING STATE & LOCALSTORAGE ---

function initBookings() {
    const stored = localStorage.getItem("rrs_bookings");
    if (stored) {
        state.bookings = JSON.parse(stored);
    } else {
        // Preload a sample booking for testing PNR lookup immediately
        const sampleDate = new Date();
        sampleDate.setDate(sampleDate.getDate() + 3); // 3 days from now
        
        const sampleBooking = {
            pnr: "1234567890",
            trainNo: "12952",
            trainName: "Rajdhani Express",
            from: "Delhi",
            to: "Mumbai",
            fromCode: "NDLS",
            toCode: "CSTM",
            deptTime: "16:55",
            arrTime: "08:35",
            date: sampleDate.toISOString().split('T')[0],
            bookingClass: "3A",
            totalFare: 2100,
            status: "CNF", // CNF or CAN
            passengers: [
                { name: "John Doe", age: "32", gender: "Male", coach: "B1", berth: "14" }
            ],
            bookedOn: new Date().toISOString()
        };
        state.bookings = [sampleBooking];
        localStorage.setItem("rrs_bookings", JSON.stringify(state.bookings));
    }
    updateBookingsBadge();
}

function updateBookingsBadge() {
    const activeCount = state.bookings.filter(b => b.status === "CNF").length;
    const badge = document.getElementById("bookings-count");
    badge.innerText = activeCount;
    badge.style.display = activeCount > 0 ? "inline-flex" : "none";
}

// --- 6. SEARCH TICKETS LOGIC ---

function handleQuickSearch(e) {
    e.preventDefault();
    const from = document.getElementById("qs-from").value;
    const to = document.getElementById("qs-to").value;
    const date = document.getElementById("qs-date").value;
    const bookingClass = document.getElementById("qs-class").value;
    const count = parseInt(document.getElementById("qs-passengers").value);

    if (from === to) {
        showToast("Source and Destination cannot be the same!");
        return;
    }

    // Set inputs in Book tab form
    document.getElementById("book-from").value = from;
    document.getElementById("book-to").value = to;
    document.getElementById("book-date").value = date;
    document.getElementById("book-class").value = bookingClass;
    document.getElementById("book-passengers").value = count;

    // Perform Search in Book View
    switchTab("book");
    executeSearch(from, to, date, bookingClass, count);
}

function handleMainSearch(e) {
    e.preventDefault();
    const from = document.getElementById("book-from").value;
    const to = document.getElementById("book-to").value;
    const date = document.getElementById("book-date").value;
    const bookingClass = document.getElementById("book-class").value;
    const count = parseInt(document.getElementById("book-passengers").value);

    if (from === to) {
        showToast("Source and Destination cannot be the same!");
        return;
    }

    executeSearch(from, to, date, bookingClass, count);
}

function executeSearch(from, to, date, bookingClass, passengerCount) {
    // Save search state
    state.searchParams = { from, to, date, bookingClass, passengerCount };

    // Search direct matches in dataset
    const matchedTrains = TRAINS.filter(train => {
        return train.from.toLowerCase() === from.toLowerCase() && 
               train.to.toLowerCase() === to.toLowerCase();
    });

    const resultsContainer = document.getElementById("search-results-container");
    const noResultsAlert = document.getElementById("no-results-alert");

    if (matchedTrains.length > 0) {
        noResultsAlert.classList.add("hidden");
        resultsContainer.classList.remove("hidden");
        document.getElementById("results-count-text").innerText = `Found ${matchedTrains.length} train(s) from ${from} to ${to} on ${formatDate(date)}`;
        
        renderDesktopTrains(matchedTrains, bookingClass);
        renderMobileTrains(matchedTrains, bookingClass);
    } else {
        resultsContainer.classList.add("hidden");
        noResultsAlert.classList.remove("hidden");
    }
    
    lucide.createIcons();
}

function renderDesktopTrains(trains, bookingClass) {
    const tbody = document.getElementById("desktop-trains-list");
    tbody.innerHTML = "";

    trains.forEach(train => {
        const fare = train.classes[bookingClass] || Object.values(train.classes)[0];
        const displayClass = train.classes[bookingClass] ? bookingClass : Object.keys(train.classes)[0];
        
        // Generate a pseudo-random seed based on train and date for seats
        const seatsAvailable = getMockSeatsCount(train.trainNo, state.searchParams.date);
        const seatsClass = seatsAvailable > 50 ? "seats-count" : (seatsAvailable > 0 ? "seats-count low" : "seats-count none");
        const seatsText = seatsAvailable > 0 ? `${seatsAvailable} Available` : "Class Full";

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>
                <div class="train-identity">
                    <span class="train-name-cell">${train.trainName}</span>
                    <span class="train-number-cell">#${train.trainNo} | ${train.type}</span>
                </div>
            </td>
            <td>
                <div><strong>${train.deptTime}</strong></div>
                <div class="train-number-cell">${train.fromCode}</div>
            </td>
            <td>
                <div class="duration-block">
                    <span class="duration-text">${train.duration}</span>
                    <div class="duration-line"></div>
                    <span class="duration-text">Direct Route</span>
                </div>
            </td>
            <td>
                <div><strong>${train.arrTime}</strong></div>
                <div class="train-number-cell">${train.toCode}</div>
            </td>
            <td>
                <div class="seat-availability-block">
                    <span class="${seatsClass}">${seatsText}</span>
                    <span class="seats-class-lbl">${displayClass}</span>
                </div>
            </td>
            <td>
                <span class="fare-text">₹${fare.toLocaleString('en-IN')}</span>
            </td>
            <td>
                <button class="btn btn-primary btn-sm" onclick="openBookingModal('${train.trainNo}', '${displayClass}')" ${seatsAvailable === 0 ? 'disabled' : ''}>
                    ${seatsAvailable === 0 ? 'Full' : 'Book Now'}
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function renderMobileTrains(trains, bookingClass) {
    const container = document.getElementById("mobile-trains-list");
    container.innerHTML = "";

    trains.forEach(train => {
        const fare = train.classes[bookingClass] || Object.values(train.classes)[0];
        const displayClass = train.classes[bookingClass] ? bookingClass : Object.keys(train.classes)[0];
        const seatsAvailable = getMockSeatsCount(train.trainNo, state.searchParams.date);
        const seatsClass = seatsAvailable > 50 ? "seats-count" : (seatsAvailable > 0 ? "seats-count low" : "seats-count none");
        const seatsText = seatsAvailable > 0 ? `${seatsAvailable} Seats` : "Full";

        const card = document.createElement("div");
        card.className = "mobile-train-card";
        card.innerHTML = `
            <div class="mobile-train-card-header">
                <div>
                    <h4 style="margin: 0;">${train.trainName}</h4>
                    <span style="font-size: 0.8rem; color: var(--text-muted);">#${train.trainNo} | ${train.type}</span>
                </div>
                <span class="fare-text" style="font-size: 1.25rem;">₹${fare.toLocaleString('en-IN')}</span>
            </div>
            
            <div class="mobile-train-card-route">
                <div>
                    <strong>${train.deptTime}</strong>
                    <div style="font-size: 0.75rem; color: var(--text-muted);">${train.fromCode}</div>
                </div>
                <div class="duration-block">
                    <span class="duration-text" style="font-size: 0.7rem;">${train.duration}</span>
                    <div class="duration-line" style="width: 60px;"></div>
                </div>
                <div style="text-align: right;">
                    <strong>${train.arrTime}</strong>
                    <div style="font-size: 0.75rem; color: var(--text-muted);">${train.toCode}</div>
                </div>
            </div>

            <div class="mobile-train-card-details">
                <div>
                    <span style="display:block; font-size:0.7rem; color:var(--text-muted);">SEAT AVAILIBILITY</span>
                    <strong class="${seatsClass}">${seatsText}</strong>
                </div>
                <div style="text-align: right;">
                    <span style="display:block; font-size:0.7rem; color:var(--text-muted);">SELECTED CLASS</span>
                    <strong>${displayClass}</strong>
                </div>
            </div>

            <button class="btn btn-primary btn-full" onclick="openBookingModal('${train.trainNo}', '${displayClass}')" ${seatsAvailable === 0 ? 'disabled' : ''}>
                ${seatsAvailable === 0 ? 'Fully Booked' : 'Book Ticket Now'}
            </button>
        `;
        container.appendChild(card);
    });
}

// --- 7. BOOKING RESERVATION FLOW ---

function openBookingModal(trainNo, bookingClass) {
    const train = TRAINS.find(t => t.trainNo === trainNo);
    if (!train) return;

    state.selectedTrain = train;
    
    const passengerCount = state.searchParams.passengerCount;
    const baseFare = train.classes[bookingClass];
    const totalFare = baseFare * passengerCount;

    // Populate summary banner
    document.getElementById("modal-train-info").innerText = `${train.trainName} (${train.trainNo})`;
    document.getElementById("modal-route-info").innerText = `${train.from} (${train.fromCode}) → ${train.to} (${train.toCode})`;
    document.getElementById("modal-class-date-info").innerText = `${bookingClass} | ${formatDate(state.searchParams.date)}`;
    
    // Populate pricing
    document.getElementById("modal-base-fare").innerText = `₹${baseFare.toLocaleString('en-IN')}`;
    document.getElementById("modal-passenger-count").innerText = `x ${passengerCount}`;
    document.getElementById("modal-total-fare").innerText = `₹${totalFare.toLocaleString('en-IN')}`;

    // Render passenger inputs
    const inputsContainer = document.getElementById("passengers-inputs-container");
    inputsContainer.innerHTML = "";

    for (let i = 1; i <= passengerCount; i++) {
        const subform = document.createElement("div");
        subform.className = "passenger-subform";
        subform.innerHTML = `
            <div class="passenger-subform-title">
                <i data-lucide="user"></i> Passenger ${i} Details
            </div>
            <div class="passenger-inputs-row">
                <div class="form-group" style="margin-bottom:0;">
                    <label for="p-name-${i}">Full Name</label>
                    <input type="text" id="p-name-${i}" placeholder="Enter Name" required>
                </div>
                <div class="form-group" style="margin-bottom:0;">
                    <label for="p-age-${i}">Age</label>
                    <input type="number" id="p-age-${i}" placeholder="Age" min="1" max="120" required>
                </div>
                <div class="form-group" style="margin-bottom:0;">
                    <label for="p-gender-${i}">Gender</label>
                    <select id="p-gender-${i}" required>
                        <option value="" disabled selected>Select</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>
                </div>
            </div>
        `;
        inputsContainer.appendChild(subform);
    }

    // Display the modal
    document.getElementById("booking-modal").classList.remove("hidden");
    lucide.createIcons();
}

function closeBookingModal() {
    document.getElementById("booking-modal").classList.add("hidden");
    state.selectedTrain = null;
}

function handleBookingConfirm(e) {
    e.preventDefault();
    if (!state.selectedTrain) return;

    const train = state.selectedTrain;
    const bookingClass = state.searchParams.bookingClass;
    const passengerCount = state.searchParams.passengerCount;
    const baseFare = train.classes[bookingClass];
    const totalFare = baseFare * passengerCount;

    // Collect passengers data
    const passengers = [];
    const coachLabel = getCoachPrefix(bookingClass) + "1";

    for (let i = 1; i <= passengerCount; i++) {
        const name = document.getElementById(`p-name-${i}`).value;
        const age = document.getElementById(`p-age-${i}`).value;
        const gender = document.getElementById(`p-gender-${i}`).value;
        const seatNo = Math.floor(Math.random() * 64) + 1; // Random seat 1-64

        passengers.push({
            name,
            age,
            gender,
            coach: coachLabel,
            berth: seatNo.toString()
        });
    }

    // Generate unique 10-digit PNR
    const pnr = generatePnr();

    // Create booking record
    const newBooking = {
        pnr: pnr,
        trainNo: train.trainNo,
        trainName: train.trainName,
        from: train.from,
        to: train.to,
        fromCode: train.fromCode,
        toCode: train.toCode,
        deptTime: train.deptTime,
        arrTime: train.arrTime,
        date: state.searchParams.date,
        bookingClass: bookingClass,
        totalFare: totalFare,
        status: "CNF",
        passengers: passengers,
        bookedOn: new Date().toISOString()
    };

    // Save to State and LocalStorage
    state.bookings.unshift(newBooking);
    localStorage.setItem("rrs_bookings", JSON.stringify(state.bookings));
    
    // Update seats cache
    updateMockSeatsCount(train.trainNo, state.searchParams.date, passengerCount);

    // Refresh badges and search view
    updateBookingsBadge();
    executeSearch(state.searchParams.from, state.searchParams.to, state.searchParams.date, bookingClass, passengerCount);

    // Close booking modal and open success modal
    closeBookingModal();
    
    document.getElementById("success-pnr-value").innerText = pnr;
    document.getElementById("success-modal").classList.remove("hidden");
    
    showToast("Ticket Booked Successfully!");
}

// --- 8. PNR LOOKUP STATUS ---

function handlePnrSearch(e) {
    e.preventDefault();
    const pnr = document.getElementById("pnr-number-input").value.trim();
    if (pnr.length !== 10) {
        showToast("Please enter a valid 10-digit PNR!");
        return;
    }

    checkPnrStatus(pnr);
}

function checkPnrStatus(pnr) {
    const booking = state.bookings.find(b => b.pnr === pnr);
    const resultContainer = document.getElementById("pnr-result-container");
    const errorAlert = document.getElementById("pnr-error-alert");

    if (booking) {
        errorAlert.classList.add("hidden");
        resultContainer.classList.remove("hidden");

        // Fill Ticket Details
        document.getElementById("ticket-pnr-value").innerText = booking.pnr;
        document.getElementById("ticket-train-info-text").innerText = `${booking.trainNo} - ${booking.trainName}`;
        document.getElementById("ticket-from-code").innerText = booking.fromCode;
        document.getElementById("ticket-from-name").innerText = booking.from;
        document.getElementById("ticket-departure-time").innerText = booking.deptTime;
        document.getElementById("ticket-to-code").innerText = booking.toCode;
        document.getElementById("ticket-to-name").innerText = booking.to;
        document.getElementById("ticket-arrival-time").innerText = booking.arrTime;
        document.getElementById("ticket-class-badge").innerText = booking.bookingClass;
        
        document.getElementById("ticket-date").innerText = formatDate(booking.date);
        document.getElementById("ticket-passenger-count").innerText = booking.passengers.length;
        document.getElementById("ticket-fare").innerText = `₹${booking.totalFare.toLocaleString('en-IN')}`;
        
        // Status Badge
        const statusBadge = document.getElementById("ticket-status-badge");
        const cancelBtn = document.getElementById("ticket-cancel-btn");

        if (booking.status === "CNF") {
            statusBadge.className = "status-badge cnf";
            statusBadge.innerText = "CNF (Confirmed)";
            cancelBtn.classList.remove("hidden");
        } else {
            statusBadge.className = "status-badge can";
            statusBadge.innerText = "CAN (Cancelled)";
            cancelBtn.classList.add("hidden");
        }

        // Render Passengers List
        const listTbody = document.getElementById("ticket-passengers-list");
        listTbody.innerHTML = "";

        booking.passengers.forEach(p => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td><strong>${p.name}</strong></td>
                <td>${p.age}</td>
                <td>${p.gender}</td>
                <td>${booking.status === "CNF" ? `${p.coach} / Berth ${p.berth}` : '--'}</td>
                <td>
                    <span class="badge ${booking.status === "CNF" ? 'badge-primary' : 'danger-light'}">
                        ${booking.status === "CNF" ? 'CNF' : 'CANCELLED'}
                    </span>
                </td>
            `;
            listTbody.appendChild(tr);
        });

        // Set up barcode text
        document.getElementById("ticket-barcode-text").innerText = `PNR-${booking.pnr}`;

        // Set up ticket cancel click
        cancelBtn.onclick = () => openCancelConfirmModal(booking.pnr);

    } else {
        resultContainer.classList.add("hidden");
        errorAlert.classList.remove("hidden");
    }

    lucide.createIcons();
}

// --- 9. TICKET CANCELLATIONS FLOW ---

function openCancelConfirmModal(pnr) {
    state.cancellationPnr = pnr;
    document.getElementById("cancel-modal-pnr").innerText = pnr;
    document.getElementById("cancel-confirm-modal").classList.remove("hidden");
}

function closeCancelConfirmModal() {
    document.getElementById("cancel-confirm-modal").classList.add("hidden");
    state.cancellationPnr = null;
}

function executeTicketCancellation() {
    const pnr = state.cancellationPnr;
    if (!pnr) return;

    const bookingIndex = state.bookings.findIndex(b => b.pnr === pnr);
    if (bookingIndex !== -1) {
        // Change Status to CAN
        state.bookings[bookingIndex].status = "CAN";
        localStorage.setItem("rrs_bookings", JSON.stringify(state.bookings));

        // Restore Seats count mock
        const booking = state.bookings[bookingIndex];
        updateMockSeatsCount(booking.trainNo, booking.date, -booking.passengers.length);

        // Update UI
        updateBookingsBadge();
        showToast(`PNR ${pnr} has been cancelled!`);
        
        // Close modal
        closeCancelConfirmModal();

        // Refresh views
        if (state.currentTab === "pnr") {
            checkPnrStatus(pnr);
        } else if (state.currentTab === "bookings") {
            renderBookingsDashboard();
        }
    }
}

// --- 10. BOOKINGS DASHBOARD VIEW ---

function renderBookingsDashboard() {
    const emptyState = document.getElementById("bookings-empty-state");
    const bookingsList = document.getElementById("bookings-list");

    if (state.bookings.length === 0) {
        emptyState.classList.remove("hidden");
        bookingsList.classList.add("hidden");
        return;
    }

    emptyState.classList.add("hidden");
    bookingsList.classList.remove("hidden");
    bookingsList.innerHTML = "";

    state.bookings.forEach(booking => {
        const isCnf = booking.status === "CNF";
        const statusBadge = isCnf ? '<span class="status-badge cnf">CNF</span>' : '<span class="status-badge can">CAN</span>';
        
        const card = document.createElement("div");
        card.className = "booking-ticket-card";
        card.innerHTML = `
            <div>
                <div class="booking-ticket-header">
                    <div>
                        <span class="booking-pnr-label">PNR NUMBER</span>
                        <strong class="booking-pnr-value">${booking.pnr}</strong>
                    </div>
                    ${statusBadge}
                </div>
                
                <div class="booking-route-summary">
                    <div class="booking-station">
                        <span class="code">${booking.fromCode}</span>
                        <span class="time">${booking.deptTime}</span>
                    </div>
                    <div class="booking-arrow">
                        <span style="font-size:0.7rem; color:var(--text-muted);">${formatDateShort(booking.date)}</span>
                        <i data-lucide="arrow-right"></i>
                        <span class="class-badge" style="margin-top:2px;">${booking.bookingClass}</span>
                    </div>
                    <div class="booking-station" style="text-align: right;">
                        <span class="code">${booking.toCode}</span>
                        <span class="time">${booking.arrTime}</span>
                    </div>
                </div>

                <div style="font-weight:600; font-size:0.95rem; margin-bottom:12px;">
                    ${booking.trainName} <span style="font-weight:400; color:var(--text-muted); font-size:0.85rem;">(#${booking.trainNo})</span>
                </div>

                <div class="booking-details-list">
                    <div class="item">
                        <span class="lbl">Passengers</span>
                        <span class="val">${booking.passengers.length} traveler(s)</span>
                    </div>
                    <div class="item" style="text-align: right;">
                        <span class="lbl">Fare Paid</span>
                        <span class="val">₹${booking.totalFare.toLocaleString('en-IN')}</span>
                    </div>
                </div>
            </div>

            <div class="booking-ticket-footer">
                <button class="btn btn-outline btn-sm" onclick="viewTicketFromDashboard('${booking.pnr}')">
                    <i data-lucide="file-text"></i> Ticket Details
                </button>
                ${isCnf ? `
                <button class="btn btn-danger btn-sm" onclick="openCancelConfirmModal('${booking.pnr}')">
                    <i data-lucide="trash-2"></i> Cancel
                </button>` : ''}
            </div>
        `;
        bookingsList.appendChild(card);
    });

    lucide.createIcons();
}

function viewTicketFromDashboard(pnr) {
    switchTab("pnr");
    document.getElementById("pnr-number-input").value = pnr;
    checkPnrStatus(pnr);
}

// --- 11. TRAIN ROUTE SCHEDULE DETAILS ---

function initScheduleDropdown() {
    const select = document.getElementById("schedule-select");
    select.innerHTML = `<option value="" disabled selected>Select a Train</option>`;

    TRAINS.forEach(train => {
        const option = document.createElement("option");
        option.value = train.trainNo;
        option.innerText = `${train.trainNo} - ${train.trainName} (${train.fromCode} to ${train.toCode})`;
        select.appendChild(option);
    });

    select.addEventListener("change", () => {
        renderTrainSchedule(select.value);
    });
}

function renderTrainSchedule(trainNo) {
    const train = TRAINS.find(t => t.trainNo === trainNo);
    const container = document.getElementById("schedule-detail-container");
    if (!train) {
        container.classList.add("hidden");
        return;
    }

    container.classList.remove("hidden");
    document.getElementById("schedule-train-name").innerText = `${train.trainName} (${train.trainNo})`;
    document.getElementById("schedule-train-type").innerText = train.type;
    document.getElementById("schedule-train-route").innerHTML = `${train.from} (${train.fromCode}) &rarr; ${train.to} (${train.toCode})`;

    const tbody = document.getElementById("schedule-stations-list");
    tbody.innerHTML = "";

    train.schedule.forEach(stop => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${stop.stopNo}</strong></td>
            <td>${stop.name}</td>
            <td><span class="class-badge">${stop.code}</span></td>
            <td>${stop.arr}</td>
            <td>${stop.dept}</td>
            <td>${stop.halt}</td>
            <td>Day ${stop.day}</td>
        `;
        tbody.appendChild(tr);
    });
}

// --- 12. UTILITIES AND HELPER FUNCTIONS ---

function handleContactSubmit(e) {
    e.preventDefault();
    showToast("Message sent successfully! We will contact you soon.");
    document.getElementById("contact-form").reset();
}

function showToast(message) {
    const toast = document.getElementById("toast-notification");
    const msgSpan = document.getElementById("toast-message");
    
    msgSpan.innerText = message;
    toast.classList.remove("hidden");
    
    // Force animations
    toast.style.animation = 'none';
    toast.offsetHeight; /* trigger reflow */
    toast.style.animation = null;

    setTimeout(() => {
        toast.classList.add("hidden");
    }, 4000);
}

function generatePnr() {
    let pnr = "";
    // Create random 10 digit string
    for (let i = 0; i < 10; i++) {
        pnr += Math.floor(Math.random() * 10);
    }
    // Avoid leading zero for typical PNR look
    if (pnr.startsWith("0")) {
        pnr = "4" + pnr.slice(1);
    }
    return pnr;
}

function getCoachPrefix(bookingClass) {
    switch (bookingClass) {
        case "1A": return "H";
        case "2A": return "A";
        case "3A": return "B";
        case "Sleeper": return "S";
        case "Chair Car": return "C";
        default: return "S";
    }
}

function formatDate(dateStr) {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
}

function formatDateShort(dateStr) {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { day: 'numeric', month: 'short' });
}

// Mock seat generator (persisted per session)
function getMockSeatsCount(trainNo, dateStr) {
    const cacheKey = `seats_${trainNo}_${dateStr}`;
    const cached = sessionStorage.getItem(cacheKey);
    if (cached !== null) {
        return parseInt(cached);
    }
    // Generate stable random based on trainNo and date characters
    let seed = parseInt(trainNo);
    for (let i = 0; i < dateStr.length; i++) {
        seed += dateStr.charCodeAt(i);
    }
    // Seat count between 5 and 115
    const seats = 5 + (seed % 110);
    sessionStorage.setItem(cacheKey, seats.toString());
    return seats;
}

function updateMockSeatsCount(trainNo, dateStr, count) {
    const cacheKey = `seats_${trainNo}_${dateStr}`;
    let seats = getMockSeatsCount(trainNo, dateStr);
    seats = Math.max(0, seats - count);
    sessionStorage.setItem(cacheKey, seats.toString());
}
