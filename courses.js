// Course Search (Demo)

const searchBtn = document.getElementById("searchBtn");

if(searchBtn){

searchBtn.addEventListener("click",()=>{

const keyword = document
.getElementById("courseSearch")
.value
.trim();

if(keyword===""){

alert("Please enter a course name.");

}else{

alert("Searching for: " + keyword);

}

});

}
