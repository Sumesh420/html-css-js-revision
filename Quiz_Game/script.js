const startScreen=document.getElementById("start-screen");
const quizScreen=document.getElementById("quiz-screen");
const resultScreen=document.getElementById("result-screen");
const startBtn=document.getElementById("start-btn");
const questionText=document.getElementById("question-text");
const currentQuestionCount=document.getElementById("current-question");
const currentScore=document.getElementById("score");
const answerContainer=document.getElementById("answers-container");
const progressBar=document.getElementById("progress");
const finalScore=document.getElementById("final-score");
const resultMessage=document.querySelector(".result-message");
const restartBtn=document.getElementById("restart-btn");
const totalQuestionSpan=document.getElementById("total-questions");
const maxScoreSpan=document.getElementById("max-score");

const quizQuestions=[
    {
        question:"What is the Capital of France??",
        answers:[
            {text:"London",
              correct:false
            },
            {text:"Berlin",
              correct:false
            },
            {text:"Paris",
              correct:true
            },
            {text:"Delhi",
              correct:false
            }
        ]
    },
    {
        question:"Which planet is known as the Red Planet??",
        answers:[
            {text:"Jupiter",
              correct:false
            },
            {text:"Mars",
              correct:true
            },
            {text:"Venus",
              correct:false
            },
            {text:"Saturn",
              correct:false
            }
        ]
    },
    {
        question:"What is the largest ocean on earth?",
        answers:[
            {text:"Atlantic Ocean",
              correct:false
            },
            {text:"Indian Ocean",
              correct:false
            },
            {text:"Arctic Ocean",
              correct:false
            },
            {text:"Pacific Ocean",
              correct:true
            }
        ]
    },
    {
        question:"Which of these is not a Programming Language??",
        answers:[
            {text:"Java",
              correct:false
            },
            {text:"CSS",
              correct:false
            },
            {text:"English",
              correct:true
            },
            {text:"Python",
              correct:false
            }
        ]
    },
    {
        question:"What is the Chemical symbol of Gold??",
        answers:[
            {text:"Go",
              correct:false
            },
            {text:"Gd",
              correct:false
            },
            {text:"Au",
              correct:true
            },
            {text:"Ag",
              correct:false
            }
        ]
    }
];
let currentQuestionIndex=0;
let score=0
let answerDisabled=false;

totalQuestionSpan.textContent=quizQuestions.length;
maxScoreSpan.textContent=quizQuestions.length;

startBtn.addEventListener("click",startQuiz);
restartBtn.addEventListener("click",restartQuiz);

function startQuiz(){
    currentQuestionIndex=0;
    currentScore.textContent=0;
    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestions();

}

function showQuestions(){
    answerDisabled=false;
    const currentQuestion=quizQuestions[currentQuestionIndex];
    currentQuestionCount.textContent=currentQuestionIndex + 1;
    const progressPercent=(currentQuestionIndex/quizQuestions.length)*100;
    progressBar.style.width=progressPercent + "%";
    questionText.textContent=currentQuestion.question;
    
    answerContainer.innerHTML=" ";

    currentQuestion.answers.forEach(answer=>{
        const button=document.createElement("button");
        button.textContent=answer.text;
        button.classList.add("answer-btn");
        button.dataset.correct=answer.correct;
        button.addEventListener("click",selectAnswer);
        answerContainer.appendChild(button);
    });
}

function selectAnswer(event){
    if(answerDisabled) return;
    answerDisabled=true;
    const selectedBtn=event.target;
    const isCorrect=selectedBtn.dataset.correct==="true";

    Array.from(answerContainer.children).forEach(button=>{
        if(button.dataset.correct==="true"){
            button.classList.add("correct");
        }else if(button===selectedBtn){
            button.classList.add("incorrect");
        }
    });

    if(isCorrect){
        score++;
        currentScore.textContent=score;
    }

    setTimeout(()=>{
        currentQuestionIndex++;
        if(currentQuestionIndex<quizQuestions.length){
            showQuestions();
        }else{
            showResult();
        }
    },1000);
};

function showResult(){
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");

    finalScore.textContent=score;

    const resultPercent=(score/quizQuestions.length)*100;
    if(resultPercent===100){
        resultMessage.textContent="Perfect! You are genius!"
    }
    else if(resultPercent>=80){
        resultMessage.textContent="Great job! You know your stuff!"
    }
    else if(resultPercent>=60){
        resultMessage.textContent="Great Effort! Keep Learning!"
    }
    else if(resultPercent>=40){
        resultMessage.textContent="Not bad! Try again to improve!"
    }
    else if(resultPercent<40){
        resultMessage.textContent="FuckOff! How dumb you are!"
    }
};

function restartQuiz(){
    resultScreen.classList.remove("active");
    startQuiz();

}