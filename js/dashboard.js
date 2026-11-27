function updateDashboard() {
  const totalEventsEl = document.getElementById("stat-total-events");
  if (!totalEventsEl) return;

  let technicalCount = 0;
  let culturalCount = 0;

  for (let i = 0; i < events.length; i++) {
    if (events[i].category === "Technical Workshop" || events[i].category === "Coding Competition") {
      technicalCount++;
    }
    if (events[i].category === "Cultural Event") {
      culturalCount++;
    }
  }


  let cancelledCount = 0;
  for (let i = 0; i < registrations.length; i++) {
    if (registrations[i].status === "Cancelled") {
      cancelledCount++;
    }
  }

  document.getElementById("stat-total-events").textContent = events.length;
  document.getElementById("stat-total-registrations").textContent = registrations.length;
  document.getElementById("stat-technical-events").textContent = technicalCount;
  document.getElementById("stat-cultural-events").textContent = culturalCount;
  document.getElementById("stat-cancelled-registrations").textContent = cancelledCount;
}

updateDashboard();