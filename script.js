let mario=document.querySelector(".mario");
let obstacle=document.querySelector(".obstacle");
let scoreText=document.querySelector(".score");
let gameOverBox=document.querySelector(".game-over");
let button=document.querySelector("button");
let marioX=50;
let marioY=0;

let obstacleX=800;
let score=0;
let isJumping=false;
let gameRunning=true;
document.addEventListener("keydown", (event)=>{

    if(gameRunning==false){
        return;
    }
    console.log(event.key);
    if(event.key==="ArrowRight" || event.key==="d" || event.key==="D"){
        marioX+=10;
        if(marioX>=550){
            marioX=550;
        }
        mario.style.left=marioX+"px";
    }
    if(event.key==="ArrowLeft" || event.key==="s" || event.key==="S"){
        marioX-=10;
        if(marioX<=50){
            marioX=50;
        }
        mario.style.left=marioX+"px";
    }
    if(event.key==="W" || event.key==="ArrowUp" ||event.key===" "){
        jump();
    }

})

function jump(){

    if(isJumping==true){
        return;
    }
    isJumping=true;
    let jumpUp=setInterval(()=>{
    marioY+=10;
    mario.style.bottom=marioY+"px";
    if(marioY>=150){
        clearInterval(jumpUp);
    
        let jumpDown=setInterval(()=>{
marioY-=10;
        mario.style.bottom=marioY+"px";

        if(marioY<=0){
            clearInterval(jumpDown);
            isJumping=false;
        }
        
        },10);
    }
    
    
},10);
}

let gameLoop=setInterval(()=>{
    obstacleX-=10;
      obstacle.style.left=obstacleX+"px";
    if(obstacleX<=-40){
      obstacleX=800;
      score++;
       scoreText.innerText=`Score: ${score}`
    }

    let marioBox=mario.getBoundingClientRect();
    let obstacleBox=obstacle.getBoundingClientRect();

    if(marioBox.right>obstacleBox.left &&
         marioBox.left<obstacleBox.right && 
         marioBox.bottom>obstacleBox.top &&
        marioBox.top<obstacleBox.bottom){
    /*console.log(marioBox);*/
gameRunning=false;
gameOverBox.style.display="flex";
    clearInterval(gameLoop);
    }
},10);

button.addEventListener("click",(start)=>{
    location.reload();
});