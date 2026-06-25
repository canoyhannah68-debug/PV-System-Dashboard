function createAccount(){


let username =
document.getElementById("regUser").value;


let password =
document.getElementById("regPass").value;



if(username=="" || password==""){

document.getElementById("regMsg").innerHTML=
"Fill all fields";

return;

}



localStorage.setItem("username",username);

localStorage.setItem("password",password);



document.getElementById("regMsg").innerHTML=
"Account Created!";


}





function showLogin(){

document.getElementById("registerPage")
.style.display="none";


document.getElementById("loginPage")
.style.display="block";

}





function showRegister(){

document.getElementById("loginPage")
.style.display="none";


document.getElementById("registerPage")
.style.display="block";

}





function checkLogin(){


let user =
localStorage.getItem("username");


let pass =
localStorage.getItem("password");



if(

document.getElementById("loginUser").value==user &&

document.getElementById("loginPass").value==pass

){


document.getElementById("loginPage")
.style.display="none";


document.getElementById("dashboard")
.style.display="block";


}

else{

document.getElementById("loginMsg")
.innerHTML=
"Wrong Username or Password";

}


}







function simulate(){


let pv =
Number(document.getElementById("pvInput").value);



let power =
pv * 0.85;


let current =
(power*1000)/230;



document.getElementById("power")
.innerHTML=
power.toFixed(2)+" kW";



document.getElementById("current")
.innerHTML=
current.toFixed(2)+" A";



document.getElementById("status")
.innerHTML=
document.getElementById("systemType").value;



document.getElementById("stats")
.innerHTML=
"Simulation Complete";


}






function logout(){


document.getElementById("dashboard")
.style.display="none";


document.getElementById("loginPage")
.style.display="block";


}