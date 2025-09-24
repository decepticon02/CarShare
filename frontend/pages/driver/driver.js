
(async function init() {
  try {
    const res = await fetch("/api/me", { method: "GET", credentials: "same-origin" });
    const data = await res.json();

    if (!data.success) {
      // not authenticated → back to login
      window.location.href = "/";
      return;
    }

    // ensure user is driver
    if (data.user.role !== "driver") {
      alert("Access denied: not a driver");
      window.location.href = "/";
      return;
    }

    // show username
    document.getElementById("welcome").textContent = `Welcome, ${data.user.username} Driver`;

    // Now you can call /api/drives or show driver-specific UI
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



//dodavanje nover voznje
const addDriveBtn = document.getElementById("addDriveBtn");
const addDriveForm = document.getElementById("addDriveForm");
const drivesList = document.getElementById("driverDrivesList");

addDriveBtn.addEventListener("click", () => {
  addDriveForm.style.display = addDriveForm.style.display === "none" ? "block" : "none";
});

addDriveForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;
  const date = document.getElementById("date").value;
  const seats = document.getElementById("seats").value;

  try {
    const res = await fetch("/api/drives", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include", 
      body: JSON.stringify({ from, to, date, seats })
    });

    const data = await res.json();
    if (data.success) {
      const li = document.createElement("li");
      li.textContent = `${from} → ${to} on ${new Date(date).toLocaleDateString()} (${seats} seats)`;
      drivesList.appendChild(li);
      addDriveForm.reset();
      addDriveForm.style.display = "none";
    } else {
      alert(data.message);
      console.log("greska");
    }
  } catch (err) {
    console.error(err);
    alert("Error adding drive.");
  }
});