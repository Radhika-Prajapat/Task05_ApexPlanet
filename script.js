let btn = document.getElementById("themeBtn");

btn.onclick = function(){

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        localStorage.setItem("theme","dark");
        btn.innerHTML = "☀️ Light Mode";
    }
    else{
        localStorage.setItem("theme","light");
        btn.innerHTML = "🌙 Dark Mode";
    }
}

if(localStorage.getItem("theme")=="dark"){
    document.body.classList.add("dark");
    btn.innerHTML = "☀️ Light Mode";
}






