function appendToResult(value){
    document.getElementById("result").innerText += value ;
}

function clearResult(){
    document.getElementById("result").innerText =' ';
}

function calc (){
    try{
        let res =eval( document.getElementById("result").innerText);
        document.getElementById("result").innerText = res;}
        catch {
            document.getElementById("result") = "Error";
        }
}

function deletechar() {
    let del = document.getElementById("result").innerText;
    document.getElementById("result").innerText = del.slice(0,-1);

}
// Dark Mode Functions
function toggleTheme() {
    const body = document.body;
    const isDarkMode = body.classList.contains('dark-mode');
    
    if (isDarkMode) {
        body.classList.remove('dark-mode');
        localStorage.setItem('theme', 'light');
    } else {
        body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark');
    }
}

// Load saved theme on page load
function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }
}

// Initialize theme when page loads
document.addEventListener('DOMContentLoaded', loadTheme);