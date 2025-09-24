const form = document.getElementById("signupForm");
const message = document.getElementById("message");
const backBtn = document.getElementById("backToLogin");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const email = document.getElementById("email").value.trim();
  const role = document.getElementById("role").value;

  // ---- Validation ----
  if (username.length < 3) {
    message.textContent = "Username must be at least 3 characters.";
    return;
  }

  if (password.length < 6) {
    message.textContent = "Password must be at least 6 characters.";
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    message.textContent = "Please enter a valid email address.";
    return;
  }

  const phoneRegex = /^\d{8,}$/; // only digits, at least 8
  if (!phoneRegex.test(phone)) {
    message.textContent = "Phone must be at least 8 digits.";
    return;
  }

  if (!role) {
    message.textContent = "Please select your role.";
    return;
  }

  // ---- Send to server ----
  const userData = { username, password, phone, email, role };

  try {
    const res = await fetch("http://localhost:5000/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData)
    });

    const data = await res.json();
    message.textContent = data.message || "Signup completed.";

    if(data.success){
      setTimeout(()=>{
        window.location.href = "/";
      }, 2000);
    }
  } catch (err) {
    message.textContent = "Error connecting to server.";
  }
});

backBtn.addEventListener("click", () => {
  window.location.href = "/"; // back to login page
});
