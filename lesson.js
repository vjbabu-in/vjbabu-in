const btn = document.getElementById("completeBtn");

btn.addEventListener("click",()=>{

localStorage.setItem("htmlLessonCompleted","true");

alert("🎉 Lesson marked as completed!");

btn.innerText="Completed ✅";

btn.disabled=true;

});
