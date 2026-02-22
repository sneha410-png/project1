function showSignup(){
document.getElementById("signupForm").classList.remove("hidden");
document.getElementById("loginForm").classList.add("hidden");
}

function showLogin(){
document.getElementById("loginForm").classList.remove("hidden");
document.getElementById("signupForm").classList.add("hidden");
}

function goDashboard(e){
e.preventDefault();
window.location.href="dashboard.html";
}

function updateSections(){

let branch = document.getElementById("branch").value;
let section = document.getElementById("section");

section.innerHTML = "<option>Select Section</option>";

let options=[];

if(branch === "cse" || branch==="cseai"){
options=["1","2","3"];
}
else if(branch==="ece" || branch==="eceai"){
options=["1","2"];
}
else if(branch==="mae"){
options=["1","2"];
}
else if(branch==="it" || branch==="aiml"){
options=["1"];
}

options.forEach(sec=>{
let opt=document.createElement("option");

let branchName = branch.toUpperCase().replace("AI","-AI");

opt.text = branchName + " " + sec;
section.add(opt);
});
}
