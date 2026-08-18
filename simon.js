//1.key press -> game started
//2.button flash(random) + level1
//3.button press, here we will check whether the sequence of the user and game is same or not , if yes then user will move to the next level but if not then game over

//first we will create an empty array of userSeq and gameSeq , and give false value to started variable
let userSeq = [];
let gameSeq = [];
let btns = ["yellow" , "red" , "purple" , "green"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");
 
document.addEventListener("keypress" , function() {
    if(started == false) {
        console.log("game started");
        started = true;
        levelUp();
    }
});

function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(() => {
        btn.classList.remove("flash");
    }, 200);
}

function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(() => {
        btn.classList.remove("userflash");
    }, 200);
}

function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `level ${level}`;

    //random button flash
    let rdmInd = Math.floor(Math.random()*4); 
    let rdmClr = btns[rdmInd];
    let rdmBtn = document.querySelector(`.${rdmClr}`);
    // console.log(rdmInd);
    // console.log(rdmClr);
    // console.log(rdmBtn);
    gameSeq.push(rdmClr);
    console.log("game sequence : ", gameSeq);
    gameFlash(rdmBtn);
}

//when user is giving input to system, user can face two situation
//1.he is in the middle of giving input -> system has to wait fot user's next button press -> check user's input
//2.user is on last input(current level index = last index)

function checkAns(idx) {
    // console.log("current level is",level);
    // let idx = level - 1;  //this is for the current index of color
    
    if(userSeq[idx] == gameSeq[idx]) {
        if(userSeq.length == gameSeq.length) {
            setTimeout(levelUp , 1000);
        }
    } else {
        h2.innerHTML = `Game Over! Your score was <b>${level}</b> <br> Press any key to start`;
        document.querySelector("body").style.backgroundColor = "red";  //back ground color becomes red
        setTimeout(function() {
            document.querySelector("body").style.backgroundColor = "white";  //here this function waits for 0.15s and then background color changes to white
        }, 150);
        reset();
    }
}

function btnPress() {
    // console.log(this);
    let btn = this;
    userFlash(btn);

    userClr = btn.getAttribute("id");
    // console.log(userClr);
    userSeq.push(userClr);
    console.log("user sequence : ", userSeq);

    checkAns(userSeq.length-1);
}

let allbtns = document.querySelectorAll(".btn");
for(btn of allbtns) {
    btn.addEventListener("click" , btnPress);
}

function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}