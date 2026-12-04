
// Quiz Questions Array

const quizQuestions = [

 {
        question: "Which part of a computer is known as its brain?",
        answer: "CPU"
    },
    {
        question: "What is the smallest prime number?",
        answer: "2"
    },
    {
        question: "Which country is famous for the Eiffel Tower?",
        answer: "France"
    },
    {
        question: "How many bits are there in one byte?",
        answer: "8"
    },
    {
        question: "Which organ pumps blood throughout the human body?",
        answer: "Heart"
    },
    {
        question: "What is the chemical symbol of gold?",
        answer: "Au"
    },
    {
        question: "Which is the fastest land animal?",
        answer: "Cheetah"
    },
    {
        question: "What is the full form of HTML?",
        answer: "Hypertext Markup Language"
    },
    {
        question: "Which planet has the most prominent ring system?",
        answer: "Saturn"
    },
    {
        question: "How many degrees are there in a right angle?",
        answer: "90"
    }
];


// Function to run the quiz

function runQuiz() {

    // Initialize score
    let score = 0;

    // Loop through all questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // Take user input
        let userAnswer = prompt(quizQuestions[i].question);

        // Check if user cancels
        if (userAnswer === null) {
            alert("Quiz cancelled!");
            return;
        }

        // Normalize input
        userAnswer = userAnswer.toLowerCase().trim();

        // Check answer
        if (userAnswer === quizQuestions[i].answer.toLowerCase().trim()) {

            score++;

            alert("Correct!");

        } else {

            alert(
                "Wrong! The correct answer is: " +
                quizQuestions[i].answer
            );

        }

    }

    // Display final score
    alert(
        "Quiz Over! Your final score is " +
        score + " out of " + quizQuestions.length
    );

}
