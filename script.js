function copyIP() {
    navigator.clipboard.writeText("https://t.me/bebratimes");

    document.getElementById("notification").style.display = "block";
}
setTimeout(function() {
    document.getElementById("notification").style.display = "none";
}, 3000);