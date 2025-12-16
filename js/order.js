// Check if user is logged in
const username = localStorage.getItem("username");

if (!username) {
  // Agar user login nahi hai to login page par redirect karo
  alert("Please login first to place an order!");
  window.location.href = "login.html";
}

// new code

const branchSelect = document.getElementById("branch");
const meatTypeSelect = document.getElementById("meatType");
const quantity = document.getElementById("quantity");
const priceInput = document.getElementById("price");

let prices = {}; // API se aayega

// Fetch branches, meat types, and prices from API
async function fetchBranchesAndMeat() {
  try {
    const res = await fetch("https://api.example.com/data"); // Replace with your API URL
    const data = await res.json();

    // Populate branches
    branchSelect.innerHTML = '<option value="">Choose a branch</option>';
    data.branches.forEach((branch) => {
      const option = document.createElement("option");
      option.value = branch.id;
      option.textContent = branch.name;
      branchSelect.appendChild(option);
    });

    // Populate meat types
    meatTypeSelect.innerHTML = '<option value="">Select meat type</option>';
    data.meatTypes.forEach((meat) => {
      const option = document.createElement("option");
      option.value = meat.id;
      option.textContent = meat.name;
      meatTypeSelect.appendChild(option);
    });

    prices = data.prices; // prices object from API
  } catch (err) {
    console.error("Error fetching data:", err);
    branchSelect.innerHTML = '<option value="">Error loading branches</option>';
    meatTypeSelect.innerHTML =
      '<option value="">Error loading meat types</option>';
  }
}

fetchBranchesAndMeat();

// Calculate total price
function calculatePrice() {
  const selectedBranch = branchSelect.value;
  const selectedMeat = meatTypeSelect.value;
  const qty = Number(quantity.value);

  if (selectedBranch && selectedMeat && qty > 0 && prices[selectedBranch]) {
    const perKgPrice = prices[selectedBranch][selectedMeat] || 0;
    const total = perKgPrice * qty;
    priceInput.value = "Rs " + total.toLocaleString();
  } else {
    priceInput.value = "";
  }
}

branchSelect.addEventListener("change", calculatePrice);
meatTypeSelect.addEventListener("change", calculatePrice);
quantity.addEventListener("input", calculatePrice);

// Form submission
document.getElementById("orderForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const branch = branchSelect.value;
  const meatType = meatTypeSelect.value;
  const qty = Number(quantity.value);
  const area = document.getElementById("area").value;
  const phone = document.getElementById("phone").value;
  const notes = document.getElementById("notes").value;

  if (!branch || !meatType || !qty || !area || !phone) {
    alert("Please fill in all required fields!");
    return;
  }

  try {
    const res = await fetch("https://api.example.com/orders", {
      // Replace with your API URL
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        branch,
        meatType,
        quantity: qty,
        area,
        phone,
        notes,
        price: priceInput.value,
      }),
    });

    const result = await res.json();

    if (res.ok) {
      showModal("orderModal");
    } else {
      alert("Error placing order: " + result.message);
    }
  } catch (err) {
    alert("Network error, try again!");
    console.error(err);
  }
});

// Modal function (if not defined in main.js)
function showModal(id) {
  document.getElementById(id).style.display = "block";
}

function closeModal(id) {
  document.getElementById(id).style.display = "none";
}












//  old code


// Agar user login hai, toh order page ka normal logic yahan continue karegaode

// document.getElementById('orderForm').addEventListener('submit', (e) => {
//   e.preventDefault();

//   const branch = document.getElementById('branch').value;
//   const meatType = document.getElementById('meatType').value;
//   const quantity = document.getElementById('quantity').value;
//   const address = document.getElementById('address').value;
//   const phone = document.getElementById('phone').value;

//   if (!branch || !meatType || !quantity || !address || !phone) {
//     alert('Please fill in all required fields!');
//     return;
//   }

//   if (isNaN(quantity) || quantity < 1) {
//     alert('Please enter a valid quantity!');
//     return;
//   }

//   showModal('orderModal');
// });

// const prices = {
//   ghulshan: { beef: 900, chicken: 450, fish: 800, mutton: 1100 },
//   gulistan: { beef: 850, chicken: 430, fish: 780, mutton: 1080 },
//   saddar: { beef: 920, chicken: 460, fish: 820, mutton: 1150 },
//   nazimabad: { beef: 880, chicken: 440, fish: 790, mutton: 1090 },
//   clifton: { beef: 950, chicken: 480, fish: 830, mutton: 1200 },
//   orangi: { beef: 870, chicken: 420, fish: 770, mutton: 1070 }
// };

// const branch = document.getElementById("branch");
// const meatType = document.getElementById("meatType");
// const quantity = document.getElementById("quantity");
// const priceInput = document.getElementById("price");

// function calculatePrice() {
//   const selectedBranch = branch.value;
//   const selectedMeat = meatType.value;
//   const qty = Number(quantity.value);

//   if (selectedBranch && selectedMeat && qty > 0) {
//     const perKgPrice = prices[selectedBranch][selectedMeat];
//     const total = perKgPrice * qty;
//     priceInput.value = "Rs " + total.toLocaleString();
//   }
// }

// branch.addEventListener("change", calculatePrice);
// meatType.addEventListener("change", calculatePrice);
// quantity.addEventListener("input", calculatePrice);