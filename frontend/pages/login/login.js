const form = document.getElementById("loginForm");
const message = document.getElementById("message");
const signupBtn = document.getElementById("signupBtn");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  try {
    const res = await fetch("http://localhost:5000/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
      credentials: "include"
    });

    const data = await res.json();
    message.textContent = data.message;


    if(data.success){
      
      if(data.role === "driver"){
        window.location.href = "/driver";
      }else if(data.role === "passenger"){
        window.location.href = "/passenger";
      }/*else if(data.role === "admin"){
        window.location.href = "/admin";
      }*/
    }
  
  } catch (err) {
    message.textContent = "Error connecting to server.";
  }
});

signupBtn.addEventListener("click", () => {
   window.location.href = "/signup"; 
});
