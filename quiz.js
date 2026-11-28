const quizQuestions = [
    {
        question: "What does HTML stand for?",
        answer: "hypertext markup language"
    },
    {
        question: "Which language is used to style web pages?",
        answer: "css"
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        answer: "let"
    },
    {
        question: "Which method converts a string to lowercase?",
        answer: "tolowercase"
    },
    {
        question: "Which function displays a popup message?",
        answer: "alert"
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        answer: "//"
    },
    {
        question: "Which loop is used to repeat a block of code?",
        answer: "for"
    },
    {
        question: "Which method removes extra spaces from the beginning and end of a string?",
        answer: "trim"
    }
];

// Step 2: Define the quiz function
function runQuiz() {

    // Step 3: Initialize score
    let score = 0;

    alert("Welcome to Prompt Quizzer!");

    // Step 4: Loop through all questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // Step 5: Ask the question
        let userAnswer = prompt(
            "Question " + (i + 1) + " of " +
            quizQuestions.length + "\n\n" +
            quizQuestions[i].question
        );

        // Step 6: Normalize the user's answer
        let normalizedAnswer = (userAnswer || "").toLowerCase().trim();

        // Step 7: Check the answer
        if (normalizedAnswer === quizQuestions[i].answer) {

            score++;

            // Step 8: Give correct answer feedback
            alert("Correct! Well done.");

        } else {

            // Give incorrect answer feedback
            alert(
                "Incorrect!\nCorrect answer: " +
                quizQuestions[i].answer
            );
        }
    }

    // Step 9: Calculate percentage
    let percentage = (score / quizQuestions.length) * 100;

    // Step 10: Display final score
    alert(
        "Quiz Completed!\n\n" +
        "Your Score: " + score + " / " +
        quizQuestions.length +
        "\nPercentage: " + percentage + "%"
    );

    // Display result in browser console
    console.log("===== QUIZ RESULT =====");
    console.log("Total Questions:", quizQuestions.length);
    console.log("Correct Answers:", score);
    console.log("Final Score:", score + "/" + quizQuestions.length);
    console.log("Percentage:", percentage + "%");
}

// Step 11: Start the quiz
runQuiz();
