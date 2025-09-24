(async function init() {
  try {
    const res = await fetch("/api/me", { method: "GET", credentials: "same-origin" });
    const data = await res.json();

    if (!data.success) {
      window.location.href = "/";
      return;
    }

    
    if (data.user.role !== "passenger") {
      alert("Access denied: not a driver");
      window.location.href = "/";
      return;
    }

    
    document.getElementById("welcome").textContent = `Welcome, ${data.user.username}`;

    
  } catch (err) {
    console.error("Error in driver init:", err);
    window.location.href = "/";
  }
})();

document.getElementById("logoutBtn").addEventListener("click", async () => {
  await fetch("/api/logout", { method: "POST", credentials: "same-origin" });
  window.location.href = "/";
});




fetch("/api/me", {
  method: "GET",
  credentials: "include"
})
.then(res => res.json())
.then(data => {
  if (!data.success) {
    window.location.href = "/";
  } else {
    document.getElementById("welcome").textContent = data.user.username;
  }
});
