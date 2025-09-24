
(async function init() {
  try {
    const res = await fetch("/api/me", {
      method: "GET",
      credentials: "same-origin" 
    });

    const data = await res.json();

    if (!data.success) {
      
      window.location.href = "/";
      return;
    }

    if (data.user.role !== "driver") {
      alert("Access denied. This page is for drivers only.");
      window.location.href = "/";
      return;
    }

    
    document.getElementById("welcome").textContent =
      `Welcome, ${data.user.username} (Driver)!`;

  } catch (err) {
    console.error("Error checking auth:", err);
    window.location.href = "/";
  }
})();


document.getElementById("logoutBtn").addEventListener("click", async () => {
  try {
    await fetch("/api/logout", {
      method: "POST",
      credentials: "same-origin"
    });
  } catch (err) {
    console.error("Logout failed:", err);
  }
  window.location.href = "/";
});


document.getElementById("addDriveBtn").addEventListener("click", () => {
  alert("Add Drive feature coming soon!");
  
});


const token = new URLSearchParams(window.location.search).get("token");

fetch(`/api/me?token=${token}`)
  .then(res => res.json())
  .then(data => {
    if(!data.success) {
      window.location.href = "/"; 
    } else {
      document.getElementById("driverName").textContent = data.user.username;
    }
  });

