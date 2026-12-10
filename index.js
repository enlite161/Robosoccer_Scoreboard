let t1points = document.getElementById("team1-score");
let t2points = document.getElementById("team2-score");

// console.log(timeSplit);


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


const startTime = () => {
    let time = document.getElementById("time");

    async function mainFunction() {
        return new Promise((resolve) => { // Loop is a promise, so that it can be broken via resolving
            
            const loop = async () => { // Defines the secondary function we run in a loop
                const timeSplit = time.textContent.split(":");
                let minutes = Number(timeSplit[0]);
                let seconds = Number(timeSplit[1]);

                if (minutes == 0) {
                    resolve(); // Ends the promise loop
                }
                else {
                    minutes -= 1;
                    time.textContent = minutes + ':' + seconds;
                    await setTimeout(loop, 1000); // Loop logic. Keeps repeating the function every 1 ms until resolved
                }
            }
            loop(); // Starts the secondary function
        });
    }

    mainFunction();
}



document.getElementById("team1-plus").addEventListener("click", () => { increasePoints(t1points) });
document.getElementById("team1-minus").addEventListener("click", () => { decreasePoints(t1points) });
document.getElementById("team1-reset").addEventListener("click", () => { resetPoints(t1points) });

document.getElementById("team2-plus").addEventListener("click", () => { increasePoints(t2points) });
document.getElementById("team2-minus").addEventListener("click", () => { decreasePoints(t2points) });
document.getElementById("team2-reset").addEventListener("click", () => { resetPoints(t2points) });

document.getElementById("time-start").addEventListener("click", startTime);
/*
document.getElementById("time-pause").addEventListener("click", pauseTime);
document.getElementById("time-reset").addEventListener("click", resetTime);
*/