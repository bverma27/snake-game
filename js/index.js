//Game constants and variables



let  direction = {x:0, y:0 };
const  foodSound = new Audio('food.mp3');
const  gameSound = new Audio('move.mp3');
const  musicSound = new Audio('music.mp3');
let speed = 2;
let lastPaintTime = 0;
let snakeArr = [
    {x:13 , y:15}
]


// Game function 
function main(ctime) {
    window.requestAnimationFrame(main);
    console.log(ctime)
    if((ctime - lastPaintTime)/1000 < 1/speed){
        return;
    }
    lastPaintTime = ctime;
    gameEngine();

}

function gameEngine(){
    // part 1 : updating the snake array and food 

    // part 2 : Display the snake and food
    //Display the snake
    board.innerHTML = "";
    snakeArr.forEach((e,index) =>{
        snakeElement = docoument.createElement('div');
        snakeElement.style.gridRowStart = e.y;
        snakeElement.style.gridcoloumnStart = e.y;
        snakeElement.classList.add('food')
        board.appendChild(snakeElement);

        //Display the snake

    
    
    
    })






}











