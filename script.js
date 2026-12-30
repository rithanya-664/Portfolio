// Open the portfolio when the button is clicked
document.getElementById("enterButton").onclick = function () {
    document.getElementById("introScreen").style.display = "none";
    document.getElementById("portfolioPage").style.display = "block";
    window.scrollTo(0, 0);
};