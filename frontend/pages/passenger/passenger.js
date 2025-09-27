(async function init() {
  try {
    
    await loadAvaliableDrives();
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


async function loadAvaliableDrives() {
  try {
    const res = await fetch("/passenger/avaliable-drives", { method: "GET", credentials: "include" });
    const data = await res.json();

    const drivesList = document.getElementById("availableDrivesList");
    drivesList.innerHTML = "";

    if (data.success && data.drives.length > 0) {
      data.drives.forEach(drive => {
        const li = document.createElement("li");
        li.textContent = `${drive.from} → ${drive.to} on ${new Date(drive.date).toLocaleDateString()} (${drive.seats} seats) `;

        // highlight: add join button
        const joinBtn = document.createElement("button");
        joinBtn.textContent = "Join Ride";
        joinBtn.onclick = async () => {
          const res = await fetch(`/passenger/join/${drive._id}`, { method: "POST", credentials: "include" });
          const result = await res.json();
          alert(result.message);
          loadAvaliableDrives(); // refresh
        };

        // highlight: add cancel button
        const cancelBtn = document.createElement("button");
        cancelBtn.textContent = "Cancel Ride";
        cancelBtn.onclick = async () => {
          const res = await fetch(`/passenger/cancel/${drive._id}`, { method: "POST", credentials: "include" });
          const result = await res.json();
          alert(result.message);
          loadAvaliableDrives(); // refresh
        };

        li.appendChild(joinBtn);
        li.appendChild(cancelBtn);

        drivesList.appendChild(li);
      });
    } else {
      const li = document.createElement("li");
      li.textContent = "No drives available!";
      drivesList.appendChild(li);
    }
  } catch (err) {
    console.error("Error loading available drives:", err);
  }
}
