const young = [
    "Enjoy your family's company",
    "Have fun with your friends",
    "Study, stay informed",
    "Stay healthy",
    "Go to school",
    "Don't go to school",
    "Hug your grandparents",
    "Try Fernet"
];

const adult = [
    "Travel as much as you can",
    "Someday you'll find your soulmate",
    "Say hi to your parents",
    "Shall we grab a beer?",
    "Work on your mind and body",
    "Have sex right now",
    "Drinking time with a friend",
    "Take it easy"
];

const senior = [
    "Take your time",
    "Send your children a message",
    "Ask for a hug",
    "Keep moving",
    "Have an asado",
    "Sex, sex",
    "Sleep",
    "R.I.P."
];

function magic8ball() {
    const age = Number(document.getElementById("age").value);
    const fortuneElement = document.getElementById("fortune");

    if (age <= 0 || document.getElementById("age").value === "") {
        fortuneElement.textContent = "Please enter a valid age!";
    } 
    else if (age < 18) {
        fortuneElement.textContent = young[Math.floor(Math.random() * young.length)];
    } 
    else if (age < 45) {
        fortuneElement.textContent = adult[Math.floor(Math.random() * adult.length)];
    } 
    else {
        fortuneElement.textContent = senior[Math.floor(Math.random() * senior.length)];
    }
}

document.getElementById("get-fortune").addEventListener("click", magic8ball);
