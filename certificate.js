const user = JSON.parse(localStorage.getItem("demoUser"));

if(user){

document.getElementById("studentName").textContent = user.name;

}

const today = new Date();

document.getElementById("date").textContent =
today.toLocaleDateString();
