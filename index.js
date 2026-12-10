let t1points = document.getElementById("team1-score");
let t2points = document.getElementById("team2-score");

let time = document.getElementById("time");
const timeSplit = time.textContent.split(":");
console.log(timeSplit);


document.getElementById("team1-plus").addEventListener("click", () => { increasePoints(t1points) });
document.getElementById("team1-minus").addEventListener("click", () => { decreasePoints(t1points) });
document.getElementById("team1-reset").addEventListener("click", () => { resetPoints(t1points) });

document.getElementById("team2-plus").addEventListener("click", () => { increasePoints(t2points) });
document.getElementById("team2-minus").addEventListener("click", () => { decreasePoints(t2points) });
document.getElementById("team2-reset").addEventListener("click", () => { resetPoints(t2points) });

document.getElementById("time-start").addEventListener("click", startTime);
document.getElementById("time-pause").addEventListener("click", pauseTime);
document.getElementById("time-reset").addEventListener("click", resetTime);


const increasePoints = (pointValue) => {
    let numPoints = Number(pointValue.textContent)
    numPoints += 1;
    pointValue.textContent = numPoints;
}

const decreasePoints = (pointValue) => {
    if (pointValue.textContent > 0) {
        pointValue.textContent -= 1;
    }
}

const resetPoints = (pointValue) => {
    pointValue.textContent = 0;
}