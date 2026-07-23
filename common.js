document.getElementById("navbar").innerHTML = `
<nav class="navbar">
    <h2>🎓 Student Study Hub</h2>

    <button id="themeBtn">
        🌙 Dark Mode
    </button>
</nav>
`;

document.getElementById("footer").innerHTML = `
<div class="home-btn">

    <a href="index.html">
        ⬅ Back to Home Page
    </a>

</div>
`;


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
