const modeBtn = document.getElementById('mode-btn');

modeBtn.onclick = ()=> {
    if(modeBtn.classList.contains('fa-sun')){
        modeBtn.classList.replace('fa-sun', 'fa-moon');
        document.body.classList.add('dark');
        localStorage.setItem('mode', 'dark');
    } else {
        modeBtn.classList.replace('fa-moon', 'fa-sun');
        document.body.classList.remove('dark');
        localStorage.setItem('mode', 'light');
    }
}

window.onload = () => {
    if(localStorage.getItem('mode') == 'dark'){
        modeBtn.classList.replace('fa-sun', 'fa-moon');
        document.body.classList.add('dark');
    } else {
        modeBtn.classList.replace('fa-moon', 'fa-sun');
        document.body.classList.remove('dark');
    }
}