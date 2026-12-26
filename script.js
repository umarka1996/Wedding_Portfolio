// Wedding information is configured in this file.
const wedding = {
  // India Standard Time is UTC+05:30. Use YYYY-MM-DDTHH:MM:SS+05:30.
  dateTime: "2027-03-21T11:30:00+05:30",
  endDateTime: "2027-03-21T12:30:00+05:30",
  couple: "Umar Kamaal & Shana Fathima",
  dateLabel: "Sunday, 21 March 2027",
  timeLabel: "11:30 AM \u2013 12:30 PM",
  venueName: "RK Convention Centre, Trivandrum",
  venueAddress: "R K Convention Centre, Sports School Road, near G V Raja Sports School, Mailom, Aruvikkara, Trivandrum, Kerala 695013",
  mapUrl: "https://maps.app.goo.gl/DsubPMYyL3UiSdzK9",
  // To add a reception, add another { time, title, description } line here.
  events: [
    { time: "11:30 AM \u2013 12:30 PM", title: "Nikah Ceremony", description: "Join us as we begin this new chapter." }
  ]
};

document.getElementById("hero-date").textContent = "21 March 2027";
document.getElementById("date-detail").textContent = wedding.dateLabel;
document.getElementById("time-detail").textContent = wedding.timeLabel;
document.getElementById("venue-detail").textContent = wedding.venueName;
document.getElementById("venue-address").textContent = wedding.venueAddress;

// Countdown
const target = new Date(wedding.dateTime).getTime();
function updateCountdown() {
  const distance = target - Date.now();
  if (distance <= 0) {
    ["days","hours","minutes","seconds"].forEach(id => document.getElementById(id).textContent = "0");
    return;
  }
  document.getElementById("days").textContent = Math.floor(distance / 86400000);
  document.getElementById("hours").textContent = Math.floor(distance / 3600000) % 24;
  document.getElementById("minutes").textContent = Math.floor(distance / 60000) % 60;
  document.getElementById("seconds").textContent = Math.floor(distance / 1000) % 60;
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Render event schedule from configuration
const eventList = document.getElementById("event-list");
eventList.innerHTML = wedding.events.map(event => `
  <article class="event">
    <div class="event-time">${escapeHTML(event.time)}</div>
    <div class="event-marker"></div>
    <div><h3>${escapeHTML(event.title)}</h3><p>${escapeHTML(event.description)}</p></div>
  </article>`).join("");

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[char]));
}

// Directions open the exact venue pin configured above.
document.getElementById("maps-button").href = wedding.mapUrl;

// Google Calendar event
document.getElementById("calendar-button").addEventListener("click", () => {
  const start = new Date(wedding.dateTime);
  const end = new Date(wedding.endDateTime);
  const fmt = d => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const url = new URL("https://calendar.google.com/calendar/render");
  url.searchParams.set("action", "TEMPLATE");
  url.searchParams.set("text", `Wedding | ${wedding.couple}`);
  url.searchParams.set("dates", `${fmt(start)}/${fmt(end)}`);
  url.searchParams.set("details", "We look forward to celebrating with you!");
  url.searchParams.set("location", wedding.venueAddress);
  window.open(url.toString(), "_blank", "noopener");
});
