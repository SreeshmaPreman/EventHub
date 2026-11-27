
const events = [
  {
    id: 1,
    name: "Frontend Essentials Workshop",
    category: "Technical Workshop",
    date: "12 Dec 2026",
    venue: "Seminar Hall A",
    fee: "₹150",
    image: "images/event-1.jpg",
    description: "Hands-on session covering responsive layouts and interactive web pages."
  },
  {
    id: 2,
    name: "Cloud & DevOps Career Talk",
    category: "Seminar",
    date: "18 Dec 2026",
    venue: "Auditorium 1",
    fee: "Free",
    image: "images/event-2.jpg",
    description: "Industry insights on cloud careers and modern engineering teams."
  },
  {
    id: 3,
    name: "Campus Code Sprint",
    category: "Coding Competition",
    date: "09 Jan 2027",
    venue: "Computer Lab 2",
    fee: "₹100",
    image: "images/event-3.jpg",
    description: "Timed problem-solving and coding challenge for students."
  },
  {
    id: 4,
    name: "Rhythm & Raaga Cultural Night",
    category: "Cultural Event",
    date: "22 Jan 2027",
    venue: "Open Air Amphitheatre",
    fee: "₹200",
    image: "images/event-4.jpg",
    description: "Music, dance, and stage performances celebrating campus talent."
  },
  {
    id: 5,
    name: "Resume & Mock Interview Clinic",
    category: "Career Development",
    date: "29 Jan 2027",
    venue: "Placement Cell Hall",
    fee: "₹50",
    image: "images/event-5.jpg",
    description: "Practical feedback on resumes and technical interview preparation."
  }
];

let selectedCategory = "All";

function makeEventCard(ev) {
  return (
    '<article class="event-card">' +
      '<img src="' + ev.image + '" alt="' + ev.name + '" />' +
      '<span class="event-category">' + ev.category + '</span>' +
      '<h3>' + ev.name + '</h3>' +
      '<p class="event-date"><strong>Date:</strong> ' + ev.date + ' | <strong>Venue:</strong> ' + ev.venue + '</p>' +
      '<p class="event-desc">' + ev.description + '</p>' +
      '<p class="event-fee"><strong>Fee:</strong> ' + ev.fee + '</p>' +
      '<div class="card-actions">' +
        '<button type="button" class="btn" onclick="showEventDetails(' + ev.id + ')">View Details</button>' +
        '<a href="registrations.html?event=' + ev.name + '#register-section" class="btn btn-primary">Register Now</a>' +
      '</div>' +
    '</article>'
  );
}

function loadHomeEvents() {
  const container = document.getElementById("home-events-container");
  if (!container) return;

  let html = "";
  for (let i = 0; i < 3; i++) {
    html += makeEventCard(events[i]);
  }
  container.innerHTML = html;
}

function displayEvents() {
  const list = document.getElementById("events-list");
  const searchInput = document.getElementById("search-input");
  const emptyMessage = document.getElementById("no-events-message");

  if (!list || !searchInput) return;

  const searchText = searchInput.value.toLowerCase();
  let html = "";
  let count = 0;

  for (let i = 0; i < events.length; i++) {
    const ev = events[i];
    const matchCategory = selectedCategory === "All" || ev.category === selectedCategory;
    const matchName = ev.name.toLowerCase().includes(searchText);

    if (matchCategory && matchName) {
      html += makeEventCard(ev);
      count++;
    }
  }

  list.innerHTML = html;

  if (count === 0) {
    emptyMessage.hidden = false;
  } else {
    emptyMessage.hidden = true;
  }
}

function showEventDetails(eventId) {
  let foundEvent = null;

  for (let i = 0; i < events.length; i++) {
    if (events[i].id === eventId) {
      foundEvent = events[i];
      break;
    }
  }

  if (!foundEvent) return;

  const panel = document.getElementById("event-details-panel");
  const content = document.getElementById("event-details-content");

  if (panel && content) {
    content.innerHTML =
      "<h3>" + foundEvent.name + "</h3>" +
      "<p><strong>Category:</strong> " + foundEvent.category + "</p>" +
      "<p><strong>Date:</strong> " + foundEvent.date + "</p>" +
      "<p><strong>Venue:</strong> " + foundEvent.venue + "</p>" +
      "<p><strong>Fee:</strong> " + foundEvent.fee + "</p>" +
      "<p>" + foundEvent.description + "</p>";
    panel.hidden = false;
  } else {
 
    alert(
      foundEvent.name + "\n" +
      "Category: " + foundEvent.category + "\n" +
      "Date: " + foundEvent.date + "\n" +
      "Venue: " + foundEvent.venue + "\n" +
      "Fee: " + foundEvent.fee + "\n\n" +
      foundEvent.description
    );
  }
}

function setupEventsPage() {
  const searchInput = document.getElementById("search-input");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const closeBtn = document.getElementById("close-details-btn");
  const panel = document.getElementById("event-details-panel");

  if (searchInput) {
    searchInput.onkeyup = function () {
      displayEvents();
    };
  }

  for (let i = 0; i < filterBtns.length; i++) {
    filterBtns[i].onclick = function () {
      for (let j = 0; j < filterBtns.length; j++) {
        filterBtns[j].classList.remove("active");
      }
      this.classList.add("active");
      selectedCategory = this.getAttribute("data-category");
      displayEvents();
    };
  }

  if (closeBtn && panel) {
    closeBtn.onclick = function () {
      panel.hidden = true;
    };
  }
}

loadHomeEvents();
setupEventsPage();
displayEvents();