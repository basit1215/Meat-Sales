

// final updated new code

// ------------------------------
// 1. ADMIN AUTHENTICATION CHECK
// ------------------------------
const admin = JSON.parse(localStorage.getItem("admin"));

if (!admin) {
  // Agar admin login nahi hai → login page par bhej do
  window.location.href = "admin-login.html";
}

// ------------------------------
// 2. LOGOUT BUTTON
// ------------------------------
document.getElementById("logoutBtn")?.addEventListener("click", async (e) => {
  e.preventDefault();

  const token = localStorage.getItem("adminToken");
  if (!token) return (window.location.href = "index.html");

  try {
    await fetch("http://localhost:8080/admin/logout", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  } catch (err) {
    console.log("Logout request failed but continuing...");
  }

  localStorage.removeItem("adminToken");
  localStorage.removeItem("admin");
  window.location.href = "index.html";
});

// ------------------------------
// 3. LOAD DASHBOARD STATS
// ------------------------------
async function loadDashboardData() {
  try {
    const response = await fetch("https://api.meatshop.com/admin/dashboard");
    const data = await response.json();

    // Top cards
    document.getElementById("pending-orders").innerText =
      data.pendingOrders || 0;
    document.getElementById("completed-orders").innerText =
      data.completedOrders || 0;
    document.getElementById("total-revenue").innerText =
      (data.totalRevenue || 0) + " PKR";

    // Most customers from
    const mostCustomersDiv = document.getElementById("most-customers-from");
    mostCustomersDiv.innerHTML = data.mostCustomersFrom
      .map(
        (branch) => `
      <div class="branch-stat-item">
        <div class="branch-stat-name">${branch.name}</div>
        <div class="branch-stat-orders">${branch.count} customers</div>
      </div>
    `
      )
      .join("");

    // Popular meat types
    const popularMeatDiv = document.getElementById("popular-meat-types");
    popularMeatDiv.innerHTML = data.popularMeatTypes
      .map(
        (meat) => `
      <div class="meat-stat-item">
        <span class="meat-name">${meat.name}</span>
        <span class="meat-count">${meat.count} orders</span>
      </div>
    `
      )
      .join("");

    // Branch performance
    const branchPerformanceDiv = document.getElementById("branch-performance");
    branchPerformanceDiv.innerHTML = data.branchPerformance
      .map(
        (branch) => `
      <div class="branch-stat-item">
        <div class="branch-stat-name">${branch.name}</div>
        <div class="branch-stat-orders">${branch.count} orders</div>
      </div>
    `
      )
      .join("");

    // All customer areas
    const allCustomerAreasDiv = document.getElementById("all-customer-areas");
    allCustomerAreasDiv.innerHTML = data.allCustomerAreas
      .map(
        (branch) => `
      <div class="branch-stat-item">
        <div class="branch-stat-name">${branch.name}</div>
        <div class="branch-stat-orders">${branch.count} customers</div>
      </div>
    `
      )
      .join("");
  } catch (error) {
    console.error("Error fetching dashboard data:", error);
  }
}

// Call the function
loadDashboardData();

// ------------------------------
// 4. ALL ORDERS TABLE (all-orders.html)
// ------------------------------
document.addEventListener("DOMContentLoaded", () => {
  const tableBody = document.querySelector(".orders-table tbody");

  if (!tableBody) return; // Agar table nahi hai, skip

  // 1. API se all orders fetch karna
  fetch("http://localhost:5000/orders")
    .then((res) => res.json())
    .then((orders) => {
      tableBody.innerHTML = ""; // Purani rows hata do
      orders.forEach((order) => {
        const tr = document.createElement("tr");

        // Status badge
        const statusClass =
          order.status.toLowerCase() === "completed"
            ? "status-delivered"
            : "status-pending";

        tr.innerHTML = `
          <td>${order.orderId}</td>
          <td>${order.customer}</td>
          <td>${order.branch}</td>
          <td>${order.meatType}</td>
          <td>${order.quantity}</td>
          <td><span class="status-badge ${statusClass}">${
          order.status
        }</span></td>
          <td>
            <button class="btn-sm ${
              statusClass === "status-pending" ? "btn-success" : ""
            }" 
            ${statusClass === "status-delivered" ? "disabled" : ""} 
            onclick="updateOrderStatus(this, '${order.orderId}')">
            Complete</button>
          </td>
        `;
        tableBody.appendChild(tr);
      });
    })
    .catch((err) => console.error("Error fetching orders:", err));
});

// 2. Update order status function
function updateOrderStatus(button, orderId) {
  fetch(`http://localhost:5000/orders/${orderId}/complete`, {
    method: "PUT",
  })
    .then((res) => res.json())
    .then((updatedOrder) => {
      // UI update
      const statusSpan =
        button.parentElement.previousElementSibling.querySelector(
          ".status-badge"
        );
      statusSpan.textContent = updatedOrder.status;
      statusSpan.classList.remove("status-pending");
      statusSpan.classList.add("status-delivered");

      button.disabled = true;
      button.classList.remove("btn-success");

      alert("Order status updated to Completed!");
    })
    .catch((err) => console.error("Error updating order:", err));
}



















// // dashboard.js
// // admin-dashboard.html

// async function loadDashboardData() {
//   try {
//     const response = await fetch("https://api.meatshop.com/admin/dashboard");
//     const data = await response.json();

//     // Stats numbers
//     document.getElementById("pending-orders").innerText = data.pendingOrders;
//     document.getElementById("completed-orders").innerText = data.completedOrders;
//     document.getElementById("total-revenue").innerText = data.totalRevenue + " PKR";

//     // Most customers from
//     const mostCustomersDiv = document.getElementById("most-customers-from");
//     mostCustomersDiv.innerHTML = data.mostCustomersFrom.map(branch => `
//       <div class="branch-stat-item">
//         <div class="branch-stat-name">${branch.name}</div>
//         <div class="branch-stat-orders">${branch.count} customers</div>
//       </div>
//     `).join('');

//     // Popular meat types
//     const popularMeatDiv = document.getElementById("popular-meat-types");
//     popularMeatDiv.innerHTML = data.popularMeatTypes.map(meat => `
//       <div class="meat-stat-item">
//         <span class="meat-name">${meat.name}</span>
//         <span class="meat-count">${meat.count} orders</span>
//       </div>
//     `).join('');

//     // Branch performance
//     const branchPerformanceDiv = document.getElementById("branch-performance");
//     branchPerformanceDiv.innerHTML = data.branchPerformance.map(branch => `
//       <div class="branch-stat-item">
//         <div class="branch-stat-name">${branch.name}</div>
//         <div class="branch-stat-orders">${branch.count} orders</div>
//       </div>
//     `).join('');

//     // All customer areas
//     const allCustomerAreasDiv = document.getElementById("all-customer-areas");
//     allCustomerAreasDiv.innerHTML = data.allCustomerAreas.map(branch => `
//       <div class="branch-stat-item">
//         <div class="branch-stat-name">${branch.name}</div>
//         <div class="branch-stat-orders">${branch.count} customers</div>
//       </div>
//     `).join('');

//   } catch (error) {
//     console.error("Error fetching dashboard data:", error);
//   }
// }

// // Call the function
// loadDashboardData();

// // all-orders.html

// // function updateOrderStatus(button) {
// //   const row = button.closest('tr');
// //   const statusCell = row.querySelector('td:nth-child(6)');
// //   const statusBadge = statusCell.querySelector('.status-badge');

// //   statusBadge.textContent = 'Completed';
// //   statusBadge.className = 'status-badge status-delivered';
// //   button.textContent = 'Complete';
// //   button.disabled = true;
// //   button.className = 'btn-sm';

// //   alert('Order status updated to Delivered!');
// // }

// document.addEventListener("DOMContentLoaded", () => {
//   const tableBody = document.querySelector(".orders-table tbody");

//   // 1. API se all orders fetch karna
//   fetch("http://localhost:5000/orders")
//     .then(res => res.json())
//     .then(orders => {
//       tableBody.innerHTML = ""; // purani manual rows hata do
//       orders.forEach(order => {
//         const tr = document.createElement("tr");

//         // Status badge
//         const statusClass =
//           order.status.toLowerCase() === "completed"
//             ? "status-delivered"
//             : "status-pending";

//         tr.innerHTML = `
//           <td>${order.orderId}</td>
//           <td>${order.customer}</td>
//           <td>${order.branch}</td>
//           <td>${order.meatType}</td>
//           <td>${order.quantity}</td>
//           <td><span class="status-badge ${statusClass}">${order.status}</span></td>
//           <td>
//             <button class="btn-sm ${statusClass === "status-pending" ? "btn-success" : ""}"
//             ${statusClass === "status-delivered" ? "disabled" : ""}
//             onclick="updateOrderStatus(this, '${order.orderId}')">
//             Complete</button>
//           </td>
//         `;
//         tableBody.appendChild(tr);
//       });
//     })
//     .catch(err => console.error("Error fetching orders:", err));
// });

// // 2. Update status button ka function
// function updateOrderStatus(button, orderId) {
//   fetch(`http://localhost:5000/orders/${orderId}/complete`, {
//     method: "PUT"
//   })
//     .then(res => res.json())
//     .then(updatedOrder => {
//       // UI me update kar do
//       const statusSpan = button.parentElement.previousElementSibling.querySelector(".status-badge");
//       statusSpan.textContent = updatedOrder.status;
//       statusSpan.classList.remove("status-pending");
//       statusSpan.classList.add("status-delivered");

//       button.disabled = true; // button disable kar do
//       button.classList.remove("btn-success");
//     })
//     .catch(err => console.error("Error updating order:", err));
// }

// // admin logout function

// document.getElementById("logoutBtn")?.addEventListener("click", async (e) => {
//   e.preventDefault();

//   const token = localStorage.getItem("adminToken");
//   if (!token) return (window.location.href = "index.html");

//   try {
//     await fetch("http://localhost:8080/admin/logout", {
//       method: "POST",
//       headers: {
//         "Authorization": `Bearer ${token}`
//       }
//     });
//   } catch (err) {
//     console.log("Logout request failed but continuing...");
//   }

//   // Frontend se logout
//   localStorage.removeItem("adminToken");

//   // Redirect to home
//   window.location.href = "index.html";
// });