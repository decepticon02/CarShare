// ================== INIT ==================
(async function init() {
  try {
    const res = await fetch("/api/me", { method: "GET", credentials: "include" });
    const data = await res.json();

    if (!data.success) {
      
      window.location.href = "/";
      return;
    }

    
    if (data.user.role !== "driver") {
      alert("Access denied: not a driver");
      window.location.href = "/";
      return;
    }

    // show username
    document.getElementById("welcome").textContent = `Welcome, ${data.user.username} Driver`;

    // ✅ Fetch and display existing drives
    loadDrives();

  } catch (err) {
    console.error("Error in driver init:", err);
    window.location.href = "/";
  }
})();

// ================== LOGOUT ==================
document.getElementById("logoutBtn").addEventListener("click", async () => {
  await fetch("/api/logout", { method: "POST", credentials: "include" });
  window.location.href = "/";
});

// ================== LOAD DRIVES ==================
async function loadDrives() {
  try {
    
    const res = await fetch("/driver/my-drives", { method: "GET", credentials: "include" });
    const data = await res.json();
    //console.log(data);
    
    const drivesList = document.getElementById("driverDrivesList");
    drivesList.innerHTML = ""; // clear old list
    
    if (data.success && data.drives.length > 0) {
      
      data.drives.forEach(drive => {
       
        const li = document.createElement("li");
        li.textContent = `${drive.from} → ${drive.to} on ${new Date(drive.date).toLocaleDateString()} (${drive.seats} seats)`;
        drivesList.appendChild(li);
      });
    } else {
      const li = document.createElement("li");
      li.textContent = "No drives yet. Add one above!";
      drivesList.appendChild(li);
    }
  } catch (err) {
    console.error("Error loading drives:", err);
  }
}

// ================== ADD DRIVE ==================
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
    const res = await fetch("/drives", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ from, to, date, seats })
    });

    const data = await res.json();
    if (data.success) {
      loadDrives(); 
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

// ================== CANCEL BUTTON ==================
document.getElementById("cancelBtn").addEventListener("click", () => {
  addDriveForm.reset();
  addDriveForm.style.display = "none";
});