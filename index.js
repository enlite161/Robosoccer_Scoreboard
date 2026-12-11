let t1points = document.getElementById("team1-score");
let t2points = document.getElementById("team2-score");
const time = document.getElementById("time");

//const matchTime = '5:00';
//let time.textContent = matchTime;

let isRunning = false; // Prevents multiple instances of mainFunction(); running if you spam the Start button
let isPaused = false;
let isReset = false;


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
    async function mainFunction() {
        return new Promise((resolve) => { // The way this loops is this function is a promise, so that it can be broken via resolving

            const loop = async () => { // Defines the secondary function we run in a loop
                const timeSplit = time.textContent.split(":");
                let minutes = Number(timeSplit[0]);
                let seconds = Number(timeSplit[1]);


                if (isPaused) {
                    await setTimeout(loop, 1000);
                }
                else if (isReset){
                    time.textContent = '5:00';
                    isRunning = false;
                    isReset = false;
                    resolve();
                }
                else if (minutes > 0 && seconds == 0) {
                    minutes -= 1;
                    seconds = 59;

                    time.textContent = minutes + ':' + seconds;
                    await setTimeout(loop, 1000);
                }
                else if (seconds >= 10) {
                    console.log('above 10: ' + seconds);
                    seconds -= 1;
                    time.textContent = minutes + ':' + seconds;
                    await setTimeout(loop, 1000); // Loop logic. Keeps repeating the function every 1 s until resolved
                }
                else if (seconds > 0 && seconds < 10) {
                    console.log('less than 10: ' + seconds)
                    seconds -= 1;
                    seconds = "0" + String(seconds);
                    time.textContent = minutes + ':' + seconds;
                    await setTimeout(loop, 1000); // Loop logic. Keeps repeating the function every 1 s until resolved
                }
                else if (minutes == 0 && seconds == 0) {
                    resolve(); // resolve(); ends the promise loop when time is done
                }
                else {
                    console.log(`Tf happened??`);
                    await setTimeout(loop, 5000);
                }
            }
            loop(); // Starts the secondary function
        });
    }

    if (!isRunning) {
        mainFunction(); // This is what STARTS the loop
        isRunning = true;
        console.log('Loop has started chat');
    }
    console.log('WHOOPS, function aint running');
}

const pauseTime = async () => {
    if (!isPaused) {
        isPaused = true;
    }
    else {
        isPaused = false;
    }
}

const resetTime = async () => {
    if (!isReset) isReset = true;
}



document.getElementById("team1-plus").addEventListener("click", () => { increasePoints(t1points) });
document.getElementById("team1-minus").addEventListener("click", () => { decreasePoints(t1points) });
document.getElementById("team1-reset").addEventListener("click", () => { resetPoints(t1points) });

document.getElementById("team2-plus").addEventListener("click", () => { increasePoints(t2points) });
document.getElementById("team2-minus").addEventListener("click", () => { decreasePoints(t2points) });
document.getElementById("team2-reset").addEventListener("click", () => { resetPoints(t2points) });

document.getElementById("time-start").addEventListener("click", startTime);
document.getElementById("time-pause").addEventListener("click", pauseTime);
document.getElementById("time-reset").addEventListener("click", resetTime);