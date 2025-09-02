// === Constants ===
const BASE = "https://fsa-crud-2aa9294fe819.herokuapp.com/api";
const COHORT = "/2407";
const API = BASE + COHORT;

// === State ===
let parties = [];
let selectedParty = null;
let guests = [];

// === Fetch Data Functions ===

async function getParties() {
  try {
    const response = await fetch(API + "/events");
    const result = await response.json();
    parties = result.data;
    render();
  } catch (error) {
    console.error("Error fetching parties:", error);
  }
}

async function getParty(id) {
  try {
    const response = await fetch(API + "/events/" + id);
    const result = await response.json();
    selectedParty = result.data;
    render();
  } catch (error) {
    console.error("Error fetching party:", error);
  }
}

async function getGuests() {
  try {
    const response = await fetch(API + "/guests");
    const result = await response.json();
    guests = result.data;
    render();
  } catch (error) {
    console.error("Error fetching guests:", error);
  }
}

// === Components ===

// Single party list item
function PartyListItem(party) {
  const li = document.createElement("li");
  li.innerHTML = `<a href="#">${party.name}</a>`;
  li.addEventListener("click", () => getParty(party.id));
  return li;
}

// List of all parties
function PartyList() {
  const ul = document.createElement("ul");
  ul.classList.add("parties");
  const listItems = parties.map(PartyListItem);
  ul.replaceChildren(...listItems); // replaces old list items with new
  return ul;
}

// Guest list for selected party
function GuestList() {
  if (!selectedParty) return document.createElement("p");

  const ul = document.createElement("ul");
  // Just list all guests (no RSVPs filtering)
  guests.forEach((guest) => {
    const li = document.createElement("li");
    li.textContent = guest.name;
    ul.appendChild(li); // adds one guest at a time
  });
  return ul;
}

// Details of selected party
function SelectedParty() {
  if (!selectedParty) {
    const p = document.createElement("p");
    p.textContent = "Please select a party to learn more.";
    return p;
  }

  const section = document.createElement("section");
  section.innerHTML = `
    <h3>${selectedParty.name} (ID: ${selectedParty.id})</h3>
    <time>${selectedParty.date}</time>
    <address>${selectedParty.location}</address>
    <p>${selectedParty.description}</p>
    <h4>Guests:</h4>
  `;
  section.appendChild(GuestList()); // adds guest list below details
  return section;
}

// === Render Function ===
function render() {
  const app = document.getElementById("app");
  app.innerHTML = ""; // clear old content

  // Page title
  const h1 = document.createElement("h1");
  h1.textContent = "Party Planner";
  app.appendChild(h1);

  // Main sections
  const main = document.createElement("main");

  // Upcoming parties
  const upcoming = document.createElement("section");
  const h2Parties = document.createElement("h2");
  h2Parties.textContent = "Upcoming Parties";
  upcoming.appendChild(h2Parties);
  upcoming.appendChild(PartyList());

  // Selected party
  const selected = document.createElement("section");
  selected.id = "selected";
  const h2Selected = document.createElement("h2");
  h2Selected.textContent = "Party Details";
  selected.appendChild(h2Selected);
  selected.appendChild(SelectedParty());

  main.appendChild(upcoming);
  main.appendChild(selected);
  app.appendChild(main);
}

// === Initialize App ===
async function init() {
  await getParties();
  await getGuests();
}

init();
