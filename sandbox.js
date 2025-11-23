// ====== DATA MODELS ======
const players = [
  {
    id: 1,
    firstName: "Lucas",
    lastName: "Moretti",
    position: "Goalkeeper",
    shirtNumber: 1,
    image: "assets/players images/gk1.png",
    games: 32,
    goals: 0,
    assists: 0,
    isStarting: true,
  },
  {
    id: 2,
    firstName: "Marco",
    lastName: "Silva",
    position: "Defender",
    shirtNumber: 4,
    image: "assets/players images/df1.png",
    games: 30,
    goals: 2,
    assists: 3,
    isStarting: true,
  },
  {
    id: 3,
    firstName: "Andreas",
    lastName: "Keller",
    position: "Defender",
    shirtNumber: 5,
    image: "assets/players images/df2.png",
    games: 28,
    goals: 1,
    assists: 1,
    isStarting: true,
  },
  {
    id: 4,
    firstName: "Marko",
    lastName: "Vuković",
    position: "Defender",
    shirtNumber: 3,
    image: "assets/players images/df3.png",
    games: 26,
    goals: 0,
    assists: 4,
    isStarting: true,
  },
  {
    id: 5,
    firstName: "Tomás",
    lastName: "Verano",
    position: "Defender",
    shirtNumber: 2,
    image: "assets/players images/df4.png",
    games: 25,
    goals: 0,
    assists: 2,
    isStarting: true,
  },
  {
    id: 6,
    firstName: "Riley",
    lastName: "Thompson",
    position: "Midfielder",
    shirtNumber: 6,
    image: "assets/players images/mf1.png",
    games: 31,
    goals: 4,
    assists: 7,
    isStarting: true,
  },
  {
    id: 7,
    firstName: "Akira",
    lastName: "Tanimoto",
    position: "Midfielder",
    shirtNumber: 8,
    image: "assets/players images/mf2.png",
    games: 30,
    goals: 3,
    assists: 10,
    isStarting: true,
  },
  {
    id: 8,
    firstName: "Callum",
    lastName: "Harrington",
    position: "Midfielder",
    shirtNumber: 10,
    image: "assets/players images/mf3.png",
    games: 29,
    goals: 6,
    assists: 5,
    isStarting: true,
  },
  {
    id: 9,
    firstName: "Jordan",
    lastName: "McAllister",
    position: "Forward",
    shirtNumber: 9,
    image: "assets/players images/fw1.png",
    games: 32,
    goals: 18,
    assists: 4,
    isStarting: true,
  },
  {
    id: 10,
    firstName: "Leo",
    lastName: "Costa",
    position: "Forward",
    shirtNumber: 11,
    image: "assets/players images/fw2.png",
    games: 27,
    goals: 12,
    assists: 6,
    isStarting: true,
  },
  {
    id: 11,
    firstName: "Daniel",
    lastName: "Aubert",
    position: "Forward",
    shirtNumber: 7,
    image: "assets/players images/fw3.png",
    games: 26,
    goals: 9,
    assists: 5,
    isStarting: true,
  },
  // Bench / squad depth
  {
    id: 12,
    firstName: "Mason",
    lastName: "Everly",
    position: "Goalkeeper",
    shirtNumber: 13,
    image: "assets/players images/gk2.png",
    games: 6,
    goals: 0,
    assists: 0,
    isStarting: false,
  },
  {
    id: 13,
    firstName: "Elias",
    lastName: "Holmström",
    position: "Defender",
    shirtNumber: 15,
    image: "assets/players images/df5.png",
    games: 18,
    goals: 1,
    assists: 1,
    isStarting: false,
  },
  {
    id: 14,
    firstName: "Niko",
    lastName: "Petrov",
    position: "Midfielder",
    shirtNumber: 18,
    image: "assets/players images/mf4.png",
    games: 20,
    goals: 2,
    assists: 3,
    isStarting: false,
  },
  {
    id: 15,
    firstName: "Vladimir",
    lastName: "Makarov",
    position: "Forward",
    shirtNumber: 19,
    image: "assets/players images/fw4.png",
    games: 14,
    goals: 5,
    assists: 1,
    isStarting: false,
  },
];

const newsItems = [
  {
    id: 1,
    title: "Captain declared fit after minor knock",
    category: "Injury",
    date: "2025-11-21",
    summary:
      "Midfielder Akira Tanimoto has been cleared to play the upcoming derby after recovering from a minor ankle issue in training.",
  },
  {
    id: 2,
    title: "Club agrees fee for young forward",
    category: "Transfer",
    date: "2025-11-19",
    summary:
      "Lions FC has reached a verbal agreement to sign 19-year-old striker Amin Haddad from Coastal United, pending medical tests.",
  },
  {
    id: 3,
    title: "Stadium pitch renovation completed",
    category: "Stadium",
    date: "2025-11-15",
    summary:
      "The new hybrid grass surface has been installed at Lions Arena, improving drainage and playing conditions ahead of winter fixtures.",
  },
  {
    id: 4,
    title: "Season tickets sold out for 7th year in a row",
    category: "Club",
    date: "2025-11-10",
    summary:
      "All available season tickets for the 2025/26 campaign have been sold, highlighting the continuous growth of the club’s fanbase.",
  },
  {
    id: 5,
    title: "Jordan McAllister wins Player of the Month",
    category: "Awards",
    date: "2025-11-05",
    summary:
      "With six goals and two assists in four matches, forward Jordan McAllister has been voted Player of the Month by fans.",
  },
  {
    id: 6,
    title: "Academy graduates sign professional contracts",
    category: "Academy",
    date: "2025-11-01",
    summary:
      "Three academy talents have signed their first professional deals, reinforcing the club’s commitment to youth development.",
  },
];

// ====== NAVBAR TOGGLE (MOBILE) ======
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  // Close menu when clicking a link (mobile UX)
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

// ====== STATS COUNTER ANIMATION ======
function animateCounters() {
  const counters = document.querySelectorAll(".stat-number");
  const speed = 200; // bigger is slower

  counters.forEach((counter) => {
    const update = () => {
      const target = +counter.getAttribute("data-target");
      const current = +counter.innerText;
      const increment = Math.max(1, Math.floor(target / speed));

      if (current < target) {
        counter.innerText = current + increment;
        requestAnimationFrame(update);
      } else {
        counter.innerText = target;
      }
    };

    update();
  });
}

// Run counters when stats section comes into view
const statsSection = document.getElementById("stats");
let statsAnimated = false;

if ("IntersectionObserver" in window && statsSection) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !statsAnimated) {
          animateCounters();
          statsAnimated = true;
          observer.disconnect();
        }
      });
    },
    { threshold: 0.4 }
  );

  observer.observe(statsSection);
} else {
  // Fallback: animate once on load
  window.addEventListener("load", animateCounters);
}

// ====== RENDER STARTING XI ======
function renderStartingXI() {
  const startingGrid = document.getElementById("startingGrid");
  if (!startingGrid) return;

  const startingPlayers = players.filter((p) => p.isStarting);

  startingGrid.innerHTML = startingPlayers
    .map(
      (p) => `
      <article class="starting-card">
        <div class="starting-header">
          <div class="starting-number">${p.shirtNumber}</div>
          <div class="starting-info">
            <div class="starting-name">${p.firstName} ${p.lastName}</div>
            <div class="starting-position">${p.position}</div>
          </div>
        </div>
        <div class="starting-meta">
          <span>Games: ${p.games}</span>
          <span>G: ${p.goals} • A: ${p.assists}</span>
        </div>
      </article>
    `
    )
    .join("");
}

// ====== RENDER FULL SQUAD ======
function renderPlayers() {
  const playerGrid = document.getElementById("playerGrid");
  if (!playerGrid) return;

  playerGrid.innerHTML = players
    .map(
      (p) => `
      <article class="player-card">
        <div class="player-image-wrapper">
          <img src="${p.image}" alt="${p.firstName} ${p.lastName}" />
          <span class="player-tag">${p.position}</span>
        </div>
        <div class="player-body">
          <h3 class="player-name">${p.firstName} ${p.lastName}</h3>
          <p class="player-pos-num">#${p.shirtNumber} • ${p.position}</p>
          <p class="player-stats">
            Games: ${p.games} &nbsp;|&nbsp;
            Goals: ${p.goals} &nbsp;|&nbsp;
            Assists: ${p.assists}
          </p>
        </div>
      </article>
    `
    )
    .join("");
}

// ====== RENDER NEWS ======
function formatNewsDate(isoDate) {
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function renderNews() {
  const newsGrid = document.getElementById("newsGrid");
  if (!newsGrid) return;

  // Sort by date (latest first)
  const sorted = [...newsItems].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  newsGrid.innerHTML = sorted
    .map(
      (n) => `
      <article class="news-card">
        <span class="news-badge">${n.category}</span>
        <h3 class="news-title">${n.title}</h3>
        <div class="news-meta">${formatNewsDate(n.date)}</div>
        <p class="news-body">${n.summary}</p>
        <a href="#" class="news-readmore">Read more</a>
      </article>
    `
    )
    .join("");
}

// ====== RENDER PLAYERS BY POSITION (FOOTER) ======
function renderPositionsList() {
  const container = document.getElementById("positionsList");
  if (!container) return;

  const groups = {
    Goalkeeper: [],
    Defender: [],
    Midfielder: [],
    Forward: [],
  };

  players.forEach((p) => {
    if (groups[p.position]) {
      groups[p.position].push(`${p.firstName} ${p.lastName}`);
    }
  });

  container.innerHTML = `
    <div class="positions-group">
      <strong>Goalkeepers</strong>
      <span>${groups.Goalkeeper.join(", ") || "—"}</span>
    </div>
    <div class="positions-group">
      <strong>Defenders</strong>
      <span>${groups.Defender.join(", ") || "—"}</span>
    </div>
    <div class="positions-group">
      <strong>Midfielders</strong>
      <span>${groups.Midfielder.join(", ") || "—"}</span>
    </div>
    <div class="positions-group">
      <strong>Forwards</strong>
      <span>${groups.Forward.join(", ") || "—"}</span>
    </div>
  `;
}

// ====== YEAR IN FOOTER ======
function setYear() {
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
}

// ====== INIT ======
document.addEventListener("DOMContentLoaded", () => {
  renderStartingXI();
  renderPlayers();
  renderNews();
  renderPositionsList();
  setYear();
});


// ====== BUY TICKET MODAL ======
const ticketModal = document.getElementById("ticketModal");
const closeModal = document.getElementById("closeModal");
const buyTicketBtn = document.getElementById("buyTicketBtn");

// Open modal
buyTicketBtn.addEventListener("click", () => {
  ticketModal.style.display = "flex";
});

// Close modal
closeModal.addEventListener("click", () => {
  ticketModal.style.display = "none";
});

// Close when clicking outside
window.addEventListener("click", (e) => {
  if (e.target === ticketModal) {
    ticketModal.style.display = "none";
  }
});

