// ===================================
// DASHBOARD PAGE
// Learn With Vijay
// ===================================

// Welcome Message
const username = document.querySelector(".user-info span");

const savedUser = JSON.parse(localStorage.getItem("demoUser"));

if(savedUser && savedUser.name){
    username.textContent = savedUser.name;
}

// Animated Counters
const counters = document.querySelectorAll(".stat-card h2");

counters.forEach(counter => {

    const target = counter.innerText.replace("%","");
    const isPercent = counter.innerText.includes("%");

    let current = 0;

    const update = () => {

        const increment = Math.max(1, Math.ceil(target / 40));

        if(current < target){

            current += increment;

            if(current > target) current = target;

            counter.innerText = isPercent ? current + "%" : current;

            requestAnimationFrame(update);

        }else{

            counter.innerText = isPercent ? target + "%" : target;

        }

    };

    update();

});

// Continue Buttons
document.querySelectorAll(".course-card button").forEach(btn=>{

    btn.addEventListener("click",()=>{

        alert("📚 Course page will be available soon.");

    });

});

// Sidebar Active State
document.querySelectorAll(".sidebar li").forEach(item=>{

    item.addEventListener("click",()=>{

        document.querySelectorAll(".sidebar li").forEach(li=>li.classList.remove("active"));

        item.classList.add("active");

    });

});

// Logout
const logout = document.querySelector(".sidebar li:last-child");

logout.addEventListener("click",()=>{

    if(confirm("Are you sure you want to logout?")){

        window.location.href = "login.html";

    }

});

console.log("Dashboard Loaded Successfully 🚀");
