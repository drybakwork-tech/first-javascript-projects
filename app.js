// A simple function to add two numbers
function add(a, b) {
    return a + b;
}

console.log("Result of 5 + 10 is: " + add(5, 10));

// A simple event listener simulation for a button
const button = {
    id: "submit-btn",
    clicked: true
};

if (button.clicked) {
    console.log("Button " + button.id + " was clicked!");
}
