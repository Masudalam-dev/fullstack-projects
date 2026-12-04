const keyboardLetters = [
    "q", "w", "e", "r", "t", "y", "u", "i", "o", "p",
    "a", "s", "d", "f", "g", "h", "j", "k", "l",
    "z", "x", "c", "v", "b", "n", "m"
];

$(document).on("keydown", (event) => {

    const pressedKey = event.key;
    if (keyboardLetters.includes(pressedKey)) {
        alert(pressedKey);
    }
    
})