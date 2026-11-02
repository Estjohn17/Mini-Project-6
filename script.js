const quizForm = document.getElementById("quiz-form");
const selectionMessage = document.getElementById("selection-message");
const result = document.getElementById("result");

if (!quizForm || !selectionMessage || !result) {
    throw new Error("The quiz form or its message elements are missing from the page.");
}

const correctAnswers = {
    q1: "A",
    q2: "C",
    q3: "D",
    q4: "A",
    q5: "A",
    q6: "D",
    q7: "A",
    q8: "B"
};

const answerInputs = quizForm.querySelectorAll('input[type="radio"]');

quizForm.querySelectorAll("fieldset").forEach((fieldset) => {
    const feedback = document.createElement("div");
    feedback.className = "question-feedback";
    feedback.setAttribute("aria-live", "polite");
    fieldset.appendChild(feedback);
});

function clearAnswerFeedback() {
    quizForm.querySelectorAll(".answer-feedback").forEach((marker) => {
        marker.textContent = "";
        marker.setAttribute("aria-hidden", "true");
        marker.removeAttribute("aria-label");
        marker.style.color = "";
    });
}

function clearQuestionFeedback() {
    quizForm.querySelectorAll(".question-feedback").forEach((feedback) => {
        feedback.textContent = "";
        feedback.classList.remove("is-correct", "is-incorrect");
    });
}

answerInputs.forEach((answer) => {
    answer.addEventListener("change", () => {
        clearAnswerFeedback();
        clearQuestionFeedback();
        selectionMessage.textContent = "Answer selected. Click Submit to see your result.";
        result.textContent = "";
    });
});

quizForm.addEventListener("submit", (event) => {
    event.preventDefault();

    let score = 0;
    clearAnswerFeedback();
    clearQuestionFeedback();

    for (const [questionName, correctValue] of Object.entries(correctAnswers)) {
        const fieldset = quizForm.querySelector(`input[name="${questionName}"]`)?.closest("fieldset");
        const selectedAnswer = quizForm.querySelector(
            `input[name="${questionName}"]:checked`
        );
        const correctInput = quizForm.querySelector(
            `input[name="${questionName}"][value="${correctValue}"]`
        );

        if (!correctInput) {
            throw new Error(`Correct answer input for ${questionName} was not found.`);
        }

        const marker = correctInput.closest(".answer-option")?.querySelector(".answer-feedback");
        if (!marker) {
            throw new Error(`Answer feedback marker for ${questionName} was not found.`);
        }

        const correctLabel = correctInput.closest(".answer-option")?.querySelector("span:not(.answer-feedback)");
        const correctText = correctLabel?.textContent?.trim() || `Option ${correctValue}`;

        marker.textContent = "✓";
        marker.style.color = "#77d18b";
        marker.setAttribute("aria-hidden", "false");
        marker.setAttribute("aria-label", "Correct answer");

        if (selectedAnswer && selectedAnswer.value !== correctValue) {
            const selectedMarker = selectedAnswer.closest(".answer-option")?.querySelector(".answer-feedback");
            if (selectedMarker) {
                selectedMarker.textContent = "✕";
                selectedMarker.style.color = "#ff7d7d";
                selectedMarker.setAttribute("aria-hidden", "false");
                selectedMarker.setAttribute("aria-label", "Incorrect answer");
            }
        }

        if (fieldset) {
            const questionFeedback = fieldset.querySelector(".question-feedback");
            if (questionFeedback) {
                questionFeedback.innerHTML = `<span class="result-icon">✓</span> Correct answer: ${correctText}`;
            }
        }

        if (selectedAnswer && selectedAnswer.value === correctValue) {
            score++;
        }
    }

    const totalQuestions = Object.keys(correctAnswers).length;
    result.textContent = `Your score is ${score}/${totalQuestions}.`;
});
