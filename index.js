let results = [0,1,2,3,4,6,"W"];
let runRate = [6,7,8,9,10,11,12];

let currentRuns = 0;
let currentWicket = 0;
let ballsLeft = 0;
let target = 0;
let yourTeam =""


document.querySelector(".start-btn").addEventListener("click", function () {
    // document.querySelector("#setup-container").classList.add(".hidden");
    // document.querySelector("#game-container").classList.remove(".hidden");
    yourTeam = document.querySelector("#your-team").value;
    const opponentTeam = document.querySelector("#opponent-team").value;
    const overs = Number(document.querySelector("#overs").value);

    const teamAbbr = yourTeam.slice(0, 3).toUpperCase();

    inputValidation(yourTeam, opponentTeam, overs);

    document.querySelector(".user-team").innerHTML = yourTeam;
    document.querySelector(".against-team").innerHTML = opponentTeam;

    document.querySelectorAll(".abbr").forEach(team => {
        team.innerHTML = teamAbbr;
    });

    document.querySelector(".total-over").innerHTML = overs;

    /* ====== BALANCED TARGET SCALING ====== */

    let baseRunRate;

    if (overs <= 2) baseRunRate = 9;       // T1–T2 (hard)
    else if (overs <= 5) baseRunRate = 8.75;  // T5
    else if (overs <= 10) baseRunRate = 8.5; // T10
    else baseRunRate = 7;                  // T20

    const difficultyBuffer = Math.floor(Math.random() * overs * 3);

    target = Math.round(overs * baseRunRate + difficultyBuffer);

    document.querySelector(".target-run").innerHTML = target;

    ballsLeft = overs * 6;

    document.querySelector(".required-runs").innerHTML = target;
    document.querySelector(".balls-left").innerHTML = ballsLeft;
});


document.querySelector(".play-btn").addEventListener("click", function () {
    if (ballsLeft > 0 && target > 0 && currentWicket < 10) {
        ballsLeft--;
        document.querySelector(".balls-left").innerHTML = ballsLeft;
        runAndWicket();
        updateOvers();
    }
    else{
        document.querySelector("#result-container").classList.remove("hidden");
        if(currentWicket === 10 || (ballsLeft === 0 && target>0 ) ){
            document.querySelector("#result-container").classList.add("defeat");
            document.querySelector(".result-heading").innerHTML ="DEFEAT";
            document.querySelector(".result-team").innerHTML =yourTeam;
            if(target === 1 && ballsLeft === 0){
                document.querySelector("#result-container").classList.add("draw");
                document.querySelector(".result-heading").innerHTML ="MATCH DRAW";
                document.querySelectorAll(".result-item").forEach(item =>
                {
                    item.hidden = true;
                });
            }
            document.querySelector(".result-outcome").innerHTML ="lost"
            document.querySelector(".result-margin").innerHTML =target;
            document.querySelector(".result-status").innerHTML ="runs";
        }
        else{
            document.querySelector("#result-container").classList.remove("defeat");
            document.querySelector("#result-container").classList.add("won");
            document.querySelector(".result-heading").innerHTML ="VICTORY";
            document.querySelector(".result-team").innerHTML =yourTeam;
            document.querySelector(".result-outcome").innerHTML ="won"
            document.querySelector(".result-margin").innerHTML =10-currentWicket;
            document.querySelector(".result-status").innerHTML ="wickets";
        }
    }
});


document.querySelector(".next-match-btn").addEventListener("click",function(){
    document.querySelector("#game-container").classList.add("hidden");
    document.querySelector("#setup-container").classList.remove("hidden");

    resetMatchState();
})
function runAndWicket() {

    let randomIndexResult = Math.floor(Math.random() * results.length);
    let currentResult = results[randomIndexResult];


    if (currentResult === "W") {
        currentWicket++;
        document.querySelector(".wickets").innerHTML = currentWicket;
    } else {
        currentRuns += currentResult;
        target -= currentResult;

        if (target < 0) target = 0; 

        document.querySelector(".runs").innerHTML = currentRuns;
        document.querySelector(".required-runs").innerHTML = target;
    }

    document.querySelector(".ball-result").innerHTML = currentResult;

}


function resetMatchState() {
    currentRuns = 0;
    currentWicket = 0;
    ballsLeft = 0;
    target = 0;
    yourTeam = "";

    document.querySelector(".runs").innerHTML = 0;
    document.querySelector(".wickets").innerHTML = 0;
    document.querySelector(".balls-left").innerHTML = 0;
    document.querySelector(".required-runs").innerHTML = 0;
    document.querySelector(".current-over").innerHTML = "0.0";
    document.querySelector(".ball-result").innerHTML = "-";

    document.querySelector("#result-container").classList.add("hidden");
    document.querySelector("#result-container").classList.remove("won", "defeat", "draw");

    document.querySelectorAll(".result-item").forEach(item => {
        item.hidden = false;
    });
}


function updateOvers() {
    const totalBalls = Number(document.querySelector(".total-over").innerHTML) * 6;
    const ballsBowled = totalBalls - ballsLeft;

    const overs = Math.floor(ballsBowled / 6);
    const balls = ballsBowled % 6;

    document.querySelector(".current-over").innerHTML = `${overs}.${balls}`;
}


function startMatch() {
    document.querySelector("#setup-container").classList.add("hidden");
    document.querySelector("#game-container").classList.remove("hidden");
}

function inputValidation(yourTeam, opponentTeam, overs) {
    if (yourTeam.trim() !== "" && opponentTeam.trim() !== "" && overs > 0) {
        startMatch();
    } else {
        alert("Team names and overs cannot be empty");
    }
}
