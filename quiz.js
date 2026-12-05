let score = 0;

const options = document.querySelectorAll(".option");

options.forEach(option=>{

option.addEventListener("click",()=>{

options.forEach(btn=>btn.disabled=true);

if(option.dataset.correct==="true"){

score=1;
option.style.background="green";

}else{

option.style.background="red";

}

});

});

document.getElementById("nextBtn").onclick=()=>{

document.querySelector(".quiz-box").style.display="none";

document.getElementById("result").style.display="block";

document.getElementById("score").innerText=score;

};
