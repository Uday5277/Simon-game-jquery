var buttonColors = ["red","blue","green","yellow"];
var gamePattern = [];

var level = 0;
var started = 0;
$(document).on("keypress",function(){
    if(!started)
    {
        $("h1").text("Level "+level);
        newSequence();
        started = true;
    }
});

$(".btn").on("click",function(){
    var userClickedButton = $(this).attr('id');
    userClickedPattern.push(userClickedButton);
    playSound(userClickedButton);
    animatePress(userClickedButton);
    checkAnswer(userClickedPattern.length-1);
});

function checkAnswer(currentLevel){
    if(gamePattern[currentLevel] === userClickedPattern[currentLevel])
    {
        if(gamePattern.length === userClickedPattern.length)
        {
            setTimeout(function(){
                newSequence();
            },1000);
        }
    }
    else{
        playSound("wrong");
        $("body").addClass("game-over");
         $("#level-title").text("Game Over, Press Any Key to Restart");

         setTimeout(function(){
            $("body").removeClass("game-over");
         },200);

         startOver();
    }
}

function newSequence(){
    userClickedPattern = [];
    $("h1").text("level "+(++level));

    var randomNumber = Math.floor(Math.random() * 4);
    var randomChoosenColor = buttonColors[randomNumber];
    gamePattern.push(randomChoosenColor);
    $("#"+randomChoosenColor).fadeIn(100).fadeOut(100).fadeIn(100);
    playSound(randomChoosenColor);

}

function animatePress(currentColor){
    $("#"+currentColor).addClass("pressed");

    setTimeout(function(){
        $("#"+currentColor).removeClass("pressed");
    },200)
}

function playSound(name){
    var audio = new Audio("./sounds/"+name+".mp3");
        audio.play();
}

function startOver()
{
    level = 0;
    gamePattern = [];
    started = false;
}


