function initNav() {
  const mobileToggle = document.querySelector(".mobile-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (mobileToggle) {
    mobileToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }

  document.addEventListener("click", (e) => {
    if (!e.target.closest("nav")) {
      navLinks?.classList.remove("active");
    }
  });
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove("active");
}

function showModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.add("active");
}

function animateCounter(element, target, duration = 1500) {
  const start = 0;
  const range = target - start;
  const increment = range / (duration / 16);
  let current = start;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 16);
}

document.addEventListener("DOMContentLoaded", initNav);



// ====== Branches Dynamic Loader ======

const username = localStorage.getItem("username"); // login check

// ===== Dynamic Navbar =====
const navLinks = document.querySelector(".nav-links");

if (navLinks) {
  navLinks.innerHTML = username
    ? `
      <li><a href="index.html">Home</a></li>
      <li><a href="branches.html">Branches</a></li>
      <li><a href="about.html">About</a></li>
      <li><a href="contact.html">Contact</a></li>
      <li><a href="dashboard.html">Dashboard</a></li>
      <li><a href="#" id="logoutBtn">Logout</a></li>
    `
    : `
      <li><a href="index.html">Home</a></li>
      <li><a href="branches.html">Branches</a></li>
      <li><a href="about.html">About</a></li>
      <li><a href="contact.html">Contact</a></li>
      <li><a href="login.html">Login</a></li>
      <li><a href="register.html">Register</a></li>
    `;

  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("username");
      window.location.reload();
    });
  }
}



// new codee

// const username = localStorage.getItem("username");

async function loadBranches() {
  const container = document.getElementById("branchesContainer");

  try {
    const res = await fetch("https://api.example.com/branches");
    const branches = await res.json();

    container.innerHTML = "";

    branches.forEach(branch => {
      const card = document.createElement("div");
      card.className = "branch-card";

      card.innerHTML = `
        <div class="branch-image" style="background-image:url('${branch.image}')"></div>
        <div class="branch-content">
          <h3>${branch.name}</h3>
          <p>📍 ${branch.location}</p>

          <a href="view-details.html?branchId=${branch.id}"
             class="btn btn-primary view-btn">
            View Details
          </a>
        </div>
      `;

      container.appendChild(card);
    });

    document.querySelectorAll(".view-btn").forEach(btn => {
      btn.addEventListener("click", e => {
        if (!username) {
          e.preventDefault();
          alert("Login required");
          window.location.href = "login.html";
        }
      });
    });

  } catch (err) {
    container.innerHTML = "<p>Error loading branches</p>";
  }
}

loadBranches();







// old coddeee
// // ===== Load Branches =====
// async function loadBranches() {
//   const container = document.getElementById("branchesContainer");
//   if (!container) return;

//   try {
//     const response = await fetch(
//       "https://your-backend-domain.com/api/branches"
//     );
//     const branches = await response.json();

//     container.innerHTML = ""; // clean old content

//     branches.forEach((branch) => {
//       const card = document.createElement("div");
//       card.classList.add("branch-card");

//       card.innerHTML = `
//         <div class="branch-image" 
//           style="background: linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)),
//           url('${branch.image}') center/cover;">
//         </div>

//         <div class="branch-content">
//           <h3>${branch.name}</h3>
//           <p class="branch-location">📍 ${branch.location}</p>

//           <div class="meat-types">
//             ${branch.types
//               .map((type) => `<span class='meat-tag'>${type}</span>`)
//               .join("")}
//           </div>

//           <p class="branch-desc">${branch.description}</p>
//           <a href="${
//             username ? `order.html?branch=${branch.id}` : "login.html"
//           }" 
//              class="btn btn-primary order-btn">View Details</a>
//         </div>
//       `;

//       container.appendChild(card);
//     });

//     // Alert guest users if they click "View Details"
//     document.querySelectorAll(".order-btn").forEach((btn) => {
//       btn.addEventListener("click", (e) => {
//         if (!username) {
//           e.preventDefault();
//           alert("Please login first to view details!");
//           window.location.href = "login.html";
//         }
//       });
//     });
//   } catch (error) {
//     container.innerHTML = "<p style='color:red;'>Failed to load branches</p>";
//     console.error("Error loading branches:", error);
//   }
// }

// loadBranches();

// index.html 4 stats

async function loadStats() {
  try {
    const response = await fetch("http://localhost:8080/api/stats");
    const data = await response.json();

    document.getElementById("totalOrders").textContent = data.totalOrders;
    document.getElementById("branches").textContent = data.branches;
    document.getElementById("meatTypes").textContent = data.meatTypes;
    document.getElementById("customerSatisfaction").textContent =
      data.customerSatisfaction;
  } catch (error) {
    console.error("Error loading stats:", error);
  }
}

loadStats();












// ====== Branches Dynamic Loader ======

// async function loadBranches() {
//   const container = document.getElementById("branchesContainer");
//   if (!container) return;

//   try {
//     const response = await fetch(
//       "https://your-backend-domain.com/api/branches"
//     );
//     const branches = await response.json();

//     container.innerHTML = ""; // clean

//     branches.forEach((branch) => {
//       const card = document.createElement("div");
//       card.classList.add("branch-card");

//       card.innerHTML = `
//         <div class="branch-image"
//           style="background: linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)),
//           url('${branch.image}') center/cover;">
//         </div>

//         <div class="branch-content">
//           <h3>${branch.name}</h3>
//           <p class="branch-location">📍 ${branch.location}</p>

//           <div class="meat-types">
//             ${branch.types
//               .map((type) => `<span class='meat-tag'>${type}</span>`)
//               .join("")}
//           </div>

//           <p class="branch-desc">${branch.description}</p>
//           <a href="order.html?branch=${
//             branch.id
//           }" class="btn btn-primary">Order Now</a>
//         </div>
//       `;

//       container.appendChild(card);
//     });
//   } catch (error) {
//     container.innerHTML = "<p style='color:red;'>Failed to load branches</p>";
//   }
// }

// loadBranches();