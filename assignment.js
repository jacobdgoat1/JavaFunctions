/*
JavaScript Functions Boot Camp
Complete each TODO. Run often.
*/

// Simple test helper (so we can verify quickly)
function test(label, actual, expected) {
    const pass = actual === expected;
    console.log(`${pass ? "✅" : "❌"} ${label} | got: ${actual} | expected: ${expected}`);
}

// ------------------------------------------------------------
// PART A: Warm-up (no parameters)
// ------------------------------------------------------------

function sayHello() {
    console.log("Hello!");
}

sayHello();
sayHello();

// ------------------------------------------------------------
// PART B: Parameters + Arguments
// ------------------------------------------------------------

function shout(word) {
    return word.toUpperCase();
}

test("B1 shout('hey')", shout("hey"), "HEY");
test("B1 shout('JavaScript')", shout("JavaScript"), "JAVASCRIPT");

function fullName(first, last) {
    return first + " " + last;
}

test("B2 fullName", fullName("Ada", "Lovelace"), "Ada Lovelace");
test("B2 fullName", fullName("Alan", "Turing"), "Alan Turing");

function isEven(n) {
    return n % 2 === 0;
}

test("B3 isEven(4)", isEven(4), true);
test("B3 isEven(7)", isEven(7), false);

// ------------------------------------------------------------
// PART C: Return values used later
// ------------------------------------------------------------

function add(a, b) {
    return a + b;
}

test("C1 add(2,3)", add(2, 3), 5);
test("C1 add(-5,10)", add(-5, 10), 5);

function average(a, b) {
    return (a + b) / 2;
}

test("C2 average(10,20)", average(10, 20), 15);
test("C2 average(5,6)", average(5, 6), 5.5);

// ------------------------------------------------------------
// PART D: Small logic inside functions
// ------------------------------------------------------------

function clamp(value, min, max) {
    if (value < min) {
        return min;
    }
    if (value > max) {
        return max;
    }
    return value;
}

test("D1 clamp low", clamp(-5, 0, 10), 0);
test("D1 clamp mid", clamp(7, 0, 10), 7);
test("D1 clamp high", clamp(99, 0, 10), 10);

function repeatWord(word, times) {
    let result = "";

    for (let i = 0; i < times; i++) {
        if (i > 0) {
            result = result + "-";
        }
        result = result + word;
    }

    return result;
}

test("D2 repeatWord", repeatWord("go", 3), "go-go-go");
test("D2 repeatWord", repeatWord("a", 1), "a");

// ------------------------------------------------------------
// PART E: Function expression
// ------------------------------------------------------------

const subtract = function(a, b) {
    return a - b;
};

test("E1 subtract(10,3)", subtract(10, 3), 7);
test("E1 subtract(3,10)", subtract(3, 10), -7);

// ------------------------------------------------------------
// PART F: Tiny “real world” mini-task
// ------------------------------------------------------------

function calculateScore(coins, gems) {
    return (coins * 10) + (gems * 50);
}

function scoreMessage(name, score) {
    return name + "'s score is " + score + ".";
}

test("F1 calculateScore", calculateScore(3, 2), 130);
test("F2 scoreMessage", scoreMessage("Nick", 130), "Nick's score is 130.");

const finalScore = calculateScore(5, 1);
console.log(scoreMessage("Player1", finalScore));