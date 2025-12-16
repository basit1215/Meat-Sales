// new code

// udashboard.js

// 1. Check if user is logged in
const username = localStorage.getItem("username");
const userId = localStorage.getItem("userId"); // assuming you store user ID after login

if (!username || !userId) {
  // Agar user login nahi hai to redirect kar do
  alert("Please login to access the dashboard.");
  window.location.href = "user-login.html";
} else {
  // Welcome message
  document.querySelector(".welcome-section h1").innerText =
    "Welcome Back, " + username + "!";

  // Navbar update: hide login/register, show logout
  const navLinks = document.querySelector(".nav-links");
  navLinks.innerHTML = `
    <li><a href="user-dashboard.html">Dashboard</a></li>
    <li><a href="branches.html">Branches</a></li>
    <li><a href="order.html">Place Order</a></li>
     <li><a href="about.html">About</a></li>
  <li><a href="contact.html">Contact</a></li>
    <li><a href="index.html" onclick="logoutUser()">Logout</a></li>
  `;
}

// 2. Logout function
function logoutUser() {
  localStorage.removeItem("username");
  localStorage.removeItem("userId");
  window.location.href = "index.html";
}

// 3. Scroll to orders section
function scrollToOrders() {
  document
    .getElementById("ordersSection")
    .scrollIntoView({ behavior: "smooth" });
}

// 4. Load orders from backend API
async function loadOrders() {
  const ordersList = document.getElementById("ordersList");

  try {
    // Replace userId in URL dynamically
    const response = await fetch(`http://localhost:8080/orders/user/${userId}`);
    const orders = await response.json();

    ordersList.innerHTML = ""; // clear old

    orders.forEach((order) => {
      const statusClass =
        order.status === "Pending" ? "status-pending" : "status-delivered";

      const card = `
        <div class="order-item">
          <div class="order-header">
            <h4>Order #${order.orderId}</h4>
            <span class="status-badge ${statusClass}">${order.status}</span>
          </div>
          <div class="order-details">
            <p><strong>Branch:</strong> ${order.branch}</p>
            <p><strong>Meat Type:</strong> ${order.meatType}</p>
            <p><strong>Quantity:</strong> ${order.quantity} KG</p>
            <p><strong>Date:</strong> ${order.date}</p>
          </div>
        </div>
      `;

      ordersList.innerHTML += card;
    });

    if (orders.length === 0) {
      ordersList.innerHTML = "<p>No orders found.</p>";
    }
  } catch (error) {
    console.error(error);
    ordersList.innerHTML = "<p>Error loading orders</p>";
  }
}

// Call loadOrders on page load
loadOrders();



















// old code

//   const username = localStorage.getItem("username");
//   if (username) {
//     document.querySelector(".welcome-section h1").innerText =
//       "Welcome Back, " + username + "!";
//   }

// new code

// const username = localStorage.getItem("username");
// if (username) {
//   document.querySelector(".welcome-section h1").innerText =
//     "Welcome Back, " + username + "!";
// } else {
//   document.querySelector(".welcome-section h1").innerText =
//     "Welcome Back, Customer!";
// }

// async function loadOrders() {
//     const ordersList = document.getElementById("ordersList");

//     try {
//       const response = await fetch("http://localhost:8080/orders/user/123");
//       const orders = await response.json();

//       ordersList.innerHTML = ""; // clear old

//       orders.forEach(order => {
//         const statusClass =
//           order.status === "Pending"
//             ? "status-pending"
//             : "status-delivered";

//         const card = `
//           <div class="order-item">
//             <div class="order-header">
//               <h4>Order #${order.orderId}</h4>
//               <span class="status-badge ${statusClass}">${order.status}</span>
//             </div>
//             <div class="order-details">
//               <p><strong>Branch:</strong> ${order.branch}</p>
//               <p><strong>Meat Type:</strong> ${order.meatType}</p>
//               <p><strong>Quantity:</strong> ${order.quantity} KG</p>
//               <p><strong>Date:</strong> ${order.date}</p>
//             </div>
//           </div>
//         `;

//         ordersList.innerHTML += card;
//       });
//     } catch (error) {
//       ordersList.innerHTML = "<p>Error loading orders</p>";
//     }
//   }

//   loadOrders();