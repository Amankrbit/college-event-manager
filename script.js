// Show/Hide Pages
function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;
  let error = document.getElementById("login-error");

  if (user === "admin" && pass === "1234") {
    document.getElementById("login-page").style.display = "none";
    document.getElementById("app").style.display = "block";
  } else {
    error.innerText = "❌ Wrong username or password!";
  }
}

// Local Storage
let events = JSON.parse(localStorage.getItem("events")) || [];

document.getElementById("event-form").addEventListener("submit", function(e) {
  e.preventDefault();

  let title = document.getElementById("title").value;
  let college = document.getElementById("college").value;
  let date = document.getElementById("date").value;
  let venue = document.getElementById("venue").value;
  let description = document.getElementById("description").value;

  let newEvent = { id: Date.now(), title, college, date, venue, description };

  events.push(newEvent);
  localStorage.setItem("events", JSON.stringify(events));
  renderEvents();

  this.reset();
});

// Render Events
function renderEvents(filtered = events) {
  let list = document.getElementById("event-list");
  list.innerHTML = "";

  if (filtered.length === 0) {
    list.innerHTML = "<p>No events found.</p>";
    return;
  }

  filtered.forEach(ev => {
    let card = document.createElement("div");
    card.className = "event-card";
    card.innerHTML = `
      <h3>${ev.title}</h3>
      <p><strong>College:</strong> ${ev.college}</p>
      <p><strong>Date:</strong> ${ev.date}</p>
      <p><strong>Venue:</strong> ${ev.venue}</p>
      <p>${ev.description}</p>
      <button onclick="deleteEvent(${ev.id})">Delete</button>
    `;
    list.appendChild(card);
  });
}

// Delete Event
function deleteEvent(id) {
  events = events.filter(ev => ev.id !== id);
  localStorage.setItem("events", JSON.stringify(events));
  renderEvents();
}

// Search Events
function searchEvent() {
  let query = document.getElementById("search").value.toLowerCase();
  let filtered = events.filter(ev =>
    ev.title.toLowerCase().includes(query) ||
    ev.college.toLowerCase().includes(query)
  );
  renderEvents(filtered);
}

// Initial Load
renderEvents();
