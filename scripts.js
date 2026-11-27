// Countdown timer simulation
let countdown = 5;
const timer = setInterval(() => {
    console.log("Countdown:", countdown);
    countdown--;
    if (countdown < 0) clearInterval(timer);
}, 1000);

// Example decision and loop
function budgetSuggestion(budget) {
    if (budget > 100) {
        return "You can explore premium destinations!";
    } else {
        return "Check out budget-friendly spots like Cape Coast!";
    }
}

for (let i = 0; i < 3; i++) {
    console.log("Suggestion " + (i + 1) + ": " + budgetSuggestion(80));
}
