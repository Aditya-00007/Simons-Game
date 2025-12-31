var gameptrn = [];
var userpatrn = [];
let clrs = ["red", "blue", "green", "yellow"];
let level = 0;
let started = false;

$(document).on("keypress", function () {
    if (!started) {
        level = 0;
        gameptrn = [];
        started = true;
        nextseq();
    }
});
$(".start").on("click", function () {
    if (!started) {
        level = 0;
        gameptrn = [];
        started = true;
        nextseq();
    }
});

$(".btn").on("click", function () {
    if (!started) return;

    let chosenclr = $(this).attr("id");
    userpatrn.push(chosenclr);

    new Audio("sounds/" + chosenclr + ".mp3").play();
    $(this).addClass("pressed");
    setTimeout(() => $(this).removeClass("pressed"), 100);

    chkans();
});

function nextseq() {
    userpatrn = [];
    level++;
    $("h1").text("Level " + level);

    let rno = Math.floor(Math.random() * 4);
    let nextclr = clrs[rno];
    gameptrn.push(nextclr);

    $("#" + nextclr).fadeIn(100).fadeOut(100).fadeIn(100);
    new Audio("sounds/" + nextclr + ".mp3").play();
}

function chkans() {
    let idx = userpatrn.length - 1;

    if (userpatrn[idx] !== gameptrn[idx]) {
        $("h1").text("Game Over!");
        $("body").addClass("game-over");
        new Audio("sounds/wrong.mp3").play();

        setTimeout(() => {
            $("body").removeClass("game-over");
            $("h1").text("Press Any Key to Start");
        }, 1000);

        started = false;
        return;
    }

    if (userpatrn.length === gameptrn.length) {
        setTimeout(nextseq, 1000);
    }
}
