// // Simulate login check
// const username = "basit"; // Dummy login
// if (!username) {
//   alert("Please login first!");
//   window.location.href = "login.html";
// }

// // Dummy meats data
// const meats = [
//   { id: 1, type: "Chicken", price: 400 },
//   { id: 2, type: "Beef", price: 1200 },
//   { id: 3, type: "Mutton", price: 1500 },
//   { id: 4, type: "Fish", price: 600 }
// ];

// let cart = [];

// // Generate meat cards
// function loadMeats() {
//   const container = document.getElementById("meatsContainer");
//   container.innerHTML = "";

//   meats.forEach(meat => {
//     const card = document.createElement("div");
//     card.classList.add("meat-card");
//     card.innerHTML = `
//       <h3>${meat.type}</h3>
//       <p>Price: ₹${meat.price} /kg</p>
//       <button class="add-cart-btn">Add to Cart</button>
//     `;

//     card.querySelector(".add-cart-btn").addEventListener("click", () => addToCart(meat));
//     container.appendChild(card);
//   });
// }

// // Add to cart
// function addToCart(meat) {
//   const exists = cart.find(item => item.id === meat.id);
//   if (exists) return; // prevent duplicate, handled by + button
//   cart.push({ ...meat, quantity: 1 });
//   updateCart();
// }

// // Update cart UI
// function updateCart() {
//   const cartContainer = document.getElementById("cartContainer");
//   const cartCount = document.getElementById("cartCount");
//   const cartTotalEl = document.getElementById("cartTotal");
//   const discountInfo = document.getElementById("discountInfo");

//   cartContainer.innerHTML = "";

//   let total = 0;

//   cart.forEach((item, index) => {
//     const itemTotal = item.price * item.quantity;
//     total += itemTotal;

//     const div = document.createElement("div");
//     div.classList.add("cart-item");

//     div.innerHTML = `
//       <h4>${item.type}</h4>
//       <p>₹${item.price} x ${item.quantity}kg = ₹${itemTotal}</p>
//       <button class="minus-btn">-</button>
//       <button class="plus-btn">+</button>
//       <button class="remove-btn">x</button>
//     `;

//     // Plus button
//     const plusBtn = div.querySelector(".plus-btn");
//     plusBtn.addEventListener("click", () => {
//       if (item.quantity < 100) item.quantity++;
//       updateCart();
//     });

//     // Minus button
//     const minusBtn = div.querySelector(".minus-btn");
//     minusBtn.addEventListener("click", () => {
//       if (item.quantity > 1) item.quantity--;
//       updateCart();
//     });

//     // Remove button
//     div.querySelector(".remove-btn").addEventListener("click", () => {
//       cart.splice(index, 1);
//       updateCart();
//     });

//     cartContainer.appendChild(div);
//   });

//   // Discount logic
//   let discount = 0;
//   if (total >= 5000) {
//     discount = total * 0.10;
//     discountInfo.textContent = `10% discount applied: -₹${discount}`;
//   } else {
//     discountInfo.textContent = "";
//   }

//   const finalTotal = total - discount;

//   cartTotalEl.textContent = finalTotal;
//   cartCount.textContent = cart.length;
// }

// // Order done
// document.getElementById("orderDoneBtn").addEventListener("click", () => {
//   if (cart.length === 0) {
//     alert("Cart is empty!");
//     return;
//   }
//   alert("Order submitted successfully! (dummy)");
//   cart = [];
//   updateCart();
// });

// loadMeats();







// const username = "basit";
// if (!username) {
//   alert("Please login first!");
//   window.location.href = "login.html";
// }

// const meats = [
//   { id: 1, type: "Chicken", price: 400 },
//   { id: 2, type: "Beef", price: 1200 },
//   { id: 3, type: "Mutton", price: 1500 },
//   { id: 4, type: "Fish", price: 600 }
// ];

// let cart = [];

// function loadMeats() {
//   const container = document.getElementById("meatsContainer");
//   container.innerHTML = "";

//   meats.forEach(meat => {
//     const card = document.createElement("div");
//     card.classList.add("meat-card");

//     card.innerHTML = `
//       <h3>${meat.type}</h3>
//       <p>₹${meat.price} / kg</p>
//       <button class="add-cart-btn">Add to Cart</button>
//     `;

//     card.querySelector(".add-cart-btn")
//         .addEventListener("click", () => addToCart(meat));

//     container.appendChild(card);
//   });
// }

// function addToCart(meat) {
//   const exists = cart.find(item => item.id === meat.id);
//   if (exists) return;

//   cart.push({ ...meat, quantity: 1 });
//   updateCart();
// }

// function updateCart() {
//   const cartContainer = document.getElementById("cartContainer");
//   const cartCount = document.getElementById("cartCount");
//   const cartTotalEl = document.getElementById("cartTotal");
//   const discountInfo = document.getElementById("discountInfo");

//   cartContainer.innerHTML = "";

//   let total = 0;

//   cart.forEach((item, index) => {
//     const subtotal = item.price * item.quantity;
//     total += subtotal;

//     const div = document.createElement("div");
//     div.classList.add("cart-item");

//     div.innerHTML = `
//       <div>
//         <h4>${item.type}</h4>
//         <p>₹${item.price} x ${item.quantity}kg = ₹${subtotal}</p>
//       </div>

//       <div>
//         <button class="minus-btn">-</button>
//         <button class="plus-btn">+</button>
//         <button class="remove-btn">X</button>
//       </div>
//     `;

//     div.querySelector(".plus-btn").onclick = () => {
//       item.quantity++;
//       updateCart();
//     };

//     div.querySelector(".minus-btn").onclick = () => {
//       if (item.quantity > 1) item.quantity--;
//       updateCart();
//     };

//     div.querySelector(".remove-btn").onclick = () => {
//       cart.splice(index, 1);
//       updateCart();
//     };

//     cartContainer.appendChild(div);
//   });

//   let discount = 0;

//   if (total >= 5000) {
//     discount = total * 0.1;
//     discountInfo.textContent = `10% discount applied: -₹${discount}`;
//   } else {
//     discountInfo.textContent = "";
//   }

//   cartTotalEl.textContent = total - discount;
//   cartCount.textContent = cart.length;
// }

// document.getElementById("orderDoneBtn").onclick = () => {
//   if (cart.length === 0) {
//     alert("Cart is empty!");
//     return;
//   }
//   alert("Order placed successfully!");
//   cart = [];
//   updateCart();
// };

// loadMeats();












// const productsData = [
//   { id: 1, name: "Beef Boneless", price: 650, img: "https://i.imgur.com/8YqGk6F.jpg" },
//   { id: 2, name: "Mutton Karahi Cut", price: 1200, img: "https://i.imgur.com/FYy5dYp.jpg" },
//   { id: 3, name: "Chicken Breast", price: 480, img: "https://i.imgur.com/4QfKuz1.jpg" },
//   { id: 4, name: "Beef Mince", price: 700, img: "https://i.imgur.com/7QF5R9n.jpg" }
// ];

// let cart = [];

// const productsEl = document.getElementById("products");
// const cartItemsEl = document.getElementById("cartItems");

// productsData.forEach(p => {
//   productsEl.innerHTML += `
//     <div class="bg-white rounded shadow p-4">
//       <img src="${p.img}" class="h-40 w-full object-cover rounded">
//       <h4 class="font-bold mt-2">${p.name}</h4>
//       <p class="text-sm">₹${p.price} / kg</p>
//       <button onclick="addToCart(${p.id})" class="mt-2 w-full bg-red-600 text-white py-2 rounded">
//         Add to Cart
//       </button>
//     </div>`;
// });

// function addToCart(id) {
//   const item = cart.find(i => i.id === id);
//   if (item) {
//     item.qty++;
//   } else {
//     const product = productsData.find(p => p.id === id);
//     cart.push({ ...product, qty: 1 });
//   }
//   renderCart();
// }

// function updateQty(id, change) {
//   const item = cart.find(i => i.id === id);
//   item.qty += change;
//   if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
//   renderCart();
// }

// function removeItem(id) {
//   cart = cart.filter(i => i.id !== id);
//   renderCart();
// }

// function renderCart() {
//   cartItemsEl.innerHTML = "";
//   let total = 0;

//   cart.forEach(item => {
//     total += item.price * item.qty;

//     cartItemsEl.innerHTML += `
//       <div class="flex justify-between items-center border p-3 rounded">
//         <div>
//           <p class="font-semibold">${item.name}</p>
//           <p class="text-sm">₹${item.price} × ${item.qty}</p>
//           <div class="flex items-center gap-2 mt-1">
//             <button onclick="updateQty(${item.id}, -1)" class="px-2 bg-gray-200">-</button>
//             <span>${item.qty}</span>
//             <button onclick="updateQty(${item.id}, 1)" class="px-2 bg-gray-200">+</button>
//           </div>
//         </div>
//         <div class="text-right">
//           <button onclick="removeItem(${item.id})" class="text-red-600">✕</button>
//           <p class="font-bold">₹${item.price * item.qty}</p>
//         </div>
//       </div>`;
//   });

//   let discount = total > 5000 ? total * 0.1 : 0;
//   let final = total - discount;

//   document.getElementById("originalTotal").innerText = `₹${total}`;
//   document.getElementById("discount").innerText = `₹${discount}`;
//   document.getElementById("finalTotal").innerText = `₹${final}`;
// }

// function completeOrder() {
//   if (cart.length === 0) {
//     alert("Cart is empty");
//     return;
//   }
//   alert("Order completed successfully!");
//   cart = [];
//   renderCart();
// }



// olddd code

// const productsData = [
// { id: 1, name: "Beef Boneless", price: 650, img: "https://i.imgur.com/8YqGk6F.jpg" },
// { id: 2, name: "Mutton Karahi Cut", price: 1200, img: "https://i.imgur.com/FYy5dYp.jpg" },
// { id: 3, name: "Chicken Breast", price: 480, img: "https://i.imgur.com/4QfKuz1.jpg" },
// { id: 4, name: "Beef Mince", price: 700, img: "https://i.imgur.com/7QF5R9n.jpg" }
// ];


// let cart = [];

// const productsEl = document.getElementById("products");
// const cartItemsEl = document.getElementById("cartItems");


// productsData.forEach(p => {
// productsEl.innerHTML += `
// <div class="bg-white rounded shadow p-4">
// <img src="${p.img}" class="h-40 w-full object-cover rounded">
// <h4 class="font-bold mt-2">${p.name}</h4>
// <p class="text-sm">₹${p.price} / kg</p>
// <button onclick="addToCart(${p.id})" class="mt-2 w-full bg-red-600 text-white py-2 rounded">
// Add to Cart
// </button>
// </div>`;
// });

// function addToCart(id) {
// const item = cart.find(i => i.id === id);
// if (item) {
// item.qty++;
// } else {
// const product = productsData.find(p => p.id === id);
// cart.push({ ...product, qty: 1 });
// }
// renderCart();
// }


// function updateQty(id, change) {
// const item = cart.find(i => i.id === id);
// item.qty += change;
// if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
// renderCart();
// }


// function removeItem(id) {
// cart = cart.filter(i => i.id !== id);
// renderCart();
// }


// function renderCart() {
// cartItemsEl.innerHTML = "";
// let total = 0;


// cart.forEach(item => {
// total += item.price * item.qty;


// cartItemsEl.innerHTML += `
// <div class="flex justify-between items-center border p-3 rounded">
// <div>
// <p class="font-semibold">${item.name}</p>
// <p class="text-sm">₹${item.price} × ${item.qty}</p>
// <div class="flex items-center gap-2 mt-1">
// <button onclick="updateQty(${item.id}, -1)" class="px-2 bg-gray-200">-</button>
// <span>${item.qty}</span>
// <button onclick="updateQty(${item.id}, 1)" class="px-2 bg-gray-200">+</button>
// </div>
// </div>
// <div class="text-right">
// <button onclick="removeItem(${item.id})" class="text-red-600">✕</button>
// <p class="font-bold">₹${item.price * item.qty}</p>
// </div>
// </div>`;
// });

// let discount = total > 5000 ? total * 0.1 : 0;
// let final = total - discount;


// document.getElementById("originalTotal").innerText = `₹${total}`;
// document.getElementById("discount").innerText = `₹${discount}`;
// document.getElementById("finalTotal").innerText = `₹${final}`;
// }


// function completeOrder() {
// if (cart.length === 0) {
// alert("Cart is empty");
// return;
// }


// generateBill();
// }

// function generateBill() {
// const { jsPDF } = window.jspdf;
// const doc = new jsPDF();


// const orderTime = new Date();
// const pickupEnd = new Date(orderTime.getTime() + 2 * 60 * 60 * 1000);


// let y = 10;


// doc.setFontSize(14);
// doc.text("MeatShop – Gulshan Branch", 10, y);
// y += 8;


// doc.setFontSize(10);
// doc.text(`Order Time: ${orderTime.toLocaleString()}`, 10, y);
// y += 5;
// doc.text(`Pickup Time: ${orderTime.toLocaleTimeString()} - ${pickupEnd.toLocaleTimeString()}`, 10, y);
// y += 8;


// doc.text("Items:", 10, y);
// y += 5;


// let total = 0;

// cart.forEach(item => {
// const itemTotal = item.price * item.qty;
// total += itemTotal;
// doc.text(`${item.name} | Qty: ${item.qty} | ₹${item.price} | Total: ₹${itemTotal}`, 10, y);
// y += 5;
// });


// let discount = total > 5000 ? total * 0.1 : 0;
// let finalTotal = total - discount;


// y += 5;
// doc.text(`Original Total: ₹${total}`, 10, y);
// y += 5;
// doc.text(`Discount: ₹${discount}`, 10, y);
// y += 5;
// doc.setFontSize(12);
// doc.text(`Final Payable Amount: ₹${finalTotal}`, 10, y);


// y += 10;
// doc.setFontSize(9);
// doc.text("Note: Order sirf 2 ghantay ke liye reserve rahe ga. Pickup na karne par order cancel ho jaye ga.", 10, y);


// doc.save("MeatShop_Bill.pdf");


// cart = [];
// renderCart();
// }










// neww code
const username = localStorage.getItem("username");

if (!username) {
  alert("Please login first");
  window.location.href = "user-login.html";
}


const params = new URLSearchParams(window.location.search);
const branchId = params.get("branchId");

let products = [];
let cart = [];

const productsEl = document.getElementById("products");
const cartItemsEl = document.getElementById("cartItems");

async function loadBranchDetails() {
  const res = await fetch(`https://api.example.com/branches/${branchId}`);
  const branch = await res.json();

  document.getElementById("branchName").innerText = branch.name;
  document.getElementById("branchDesc").innerText = branch.description;
}

async function loadMeats() {
  const res = await fetch(`https://api.example.com/branches/${branchId}/meats`);
  products = await res.json();

  productsEl.innerHTML = "";

  products.forEach(p => {
    productsEl.innerHTML += `
      <div class="bg-white p-4 rounded shadow">
        <img src="${p.image}" class="h-40 w-full object-cover">
        <h4 class="font-bold mt-2">${p.name}</h4>
        <p>Rs ${p.price} / kg</p>
        <button onclick="addToCart(${p.id})"
          class="mt-2 w-full bg-red-600 text-white py-2 rounded">
          Add to Cart
        </button>
      </div>`;
  });
}

function addToCart(id) {
  const item = cart.find(i => i.id === id);
  if (item) item.qty++;
  else {
    const p = products.find(p => p.id === id);
    cart.push({ ...p, qty: 1 });
  }
  renderCart();
}

function renderCart() {
  cartItemsEl.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.qty;

    cartItemsEl.innerHTML += `
      <div class="flex justify-between border p-3 rounded">
        <div>
          <p>${item.name}</p>
          <p>Rs ${item.price} × ${item.qty}</p>
        </div>
        <div>
          <button onclick="removeItem(${item.id})">✕</button>
          <p class="font-bold">Rs ${item.price * item.qty}</p>
        </div>
      </div>`;
  });

  const discount = total > 5000 ? total * 0.1 : 0;
  document.getElementById("originalTotal").innerText = `Rs ${total}`;
  document.getElementById("discount").innerText = `Rs ${discount}`;
  document.getElementById("finalTotal").innerText = `Rs ${total - discount}`;
}

function removeItem(id) {
  cart = cart.filter(i => i.id !== id);
  renderCart();
}

async function completeOrder() {
  if (!cart.length) return alert("Cart empty");

  const orderPayload = {
    branchId,
    items: cart.map(i => ({
      meatId: i.id,
      qty: i.qty,
      price: i.price
    }))
  };

  await fetch("https://api.example.com/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(orderPayload)
  });

  generateBill();
}

loadBranchDetails();
loadMeats();
