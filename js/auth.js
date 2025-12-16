

// ----------------------
// USER REGISTER
// ----------------------
document
  .getElementById("registerForm")
  ?.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const address = document.getElementById("address").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // 👉 Backend register API
    const res = await fetch("http://localhost:8080/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, phone, address, password }),
    });

    const data = await res.json();

    if (res.ok) {
      alert("Registration successful! You can now login.");
      window.location.href = "login.html";
    } else {
      alert(data.message || "Registration failed");
    }
  });



// ----------------------
// USER LOGIN
// ----------------------
document
  .getElementById("userLoginForm")
  ?.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // 👉 Backend user login API
    const res = await fetch("http://localhost:5500/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (res.ok) {
      // ✔ Save user name & ID in localStorage
      localStorage.setItem("username", data.name);
      localStorage.setItem("userId", data.userId);

      alert("Login successful!");
      window.location.href = "user-dashboard.html";
    } else {
      alert(data.message || "Invalid email or password!");
    }
  });

// for admin

document
  .getElementById("adminLoginForm")
  ?.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    try {
      const response = await fetch("http://localhost:8080/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Invalid admin credentials");
        return;
      }

      // Save admin session
      localStorage.setItem("admin", JSON.stringify(data.admin));

      alert("Admin login successful!");
      window.location.href = "admin-dashboard.html";
    } catch (error) {
      alert("Server error. Please try again later.");
      console.error(error);
    }
  });







// document.getElementById('registerForm')?.addEventListener('submit', (e) => {
//   e.preventDefault();
//   const password = document.getElementById('password').value;
//   const confirmPassword = document.getElementById('confirmPassword').value;

//   if (password !== confirmPassword) {
//     alert('Passwords do not match!');
//     return;
//   }

//   alert('Registration successful! You can now login.');
//   window.location.href = 'login.html';
// });

// document.getElementById('adminLoginForm')?.addEventListener('submit', (e) => {
//   e.preventDefault();
//   alert('Admin login successful!');
//   window.location.href = 'admin-dashboard.html';
// });

// document.getElementById('userLoginForm')?.addEventListener('submit', (e) => {
//   e.preventDefault();
//   alert('Login successful!');
//   window.location.href = 'user-dashboard.html';
// });
// 






// ----------------------
// ADMIN LOGIN
// ----------------------
// document.getElementById("adminLoginForm")?.addEventListener("submit", (e) => {
//   e.preventDefault();
//   alert("Admin login successful!");
//   window.location.href = "admin-dashboard.html";
// });