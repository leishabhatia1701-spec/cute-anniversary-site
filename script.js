const reasons = [
    "Because you make me feel safe.",
    "Because your smile fixes my bad days.",
    "Because life feels softer with you in it.",
    "Because you always understand me.",
    "Because every memory with you feels special.",
    "Because I can be completely myself around you.",
    "Because your laugh is my favorite sound.",
    "Because you make ordinary moments magical."
];

const secrets = [
    "You are my favorite notification ♡",
    "I still get excited every time I talk to you.",
    "No matter what happens, I’ll always care for you deeply."
];

document.getElementById("loveBtn").addEventListener("click", () => {
    const random = reasons[Math.floor(Math.random() * reasons.length)];
    document.getElementById("loveMessage").innerText = random;
});

function showSecret(index){
    document.getElementById("secretMessage").innerText = secrets[index];
}

const openBtn = document.getElementById("openBtn");

openBtn.addEventListener("click", () => {

    document.getElementById("intro").style.opacity = "0";

    setTimeout(() => {

        document.getElementById("intro").style.display = "none";

        document.getElementById("mainContent").style.opacity = "1";

    }, 1200);

});

const anniversaryDate = new Date("January 23, 2026 13:31:00").getTime();

function updateCountdown(){

    const now = new Date().getTime();

    const difference = now - anniversaryDate;

    const days =
    Math.floor(difference / (1000 * 60 * 60 * 24));

    const hours =
    Math.floor(
        (difference % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutes =
    Math.floor(
        (difference % (1000 * 60 * 60))
        / (1000 * 60)
    );

    const seconds =
    Math.floor(
        (difference % (1000 * 60))
        / 1000
    );

    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;
}

setInterval(updateCountdown, 1000);

updateCountdown();

const letters = [

`Always remember that when you're sad, I'm sad.

Whenever you feel sad, call me up. I'll always cheer your mood.

I know things feel heavy right now,
but I need you to remember that
you are never alone.

You are deeply loved,
deeply appreciated,
and you matter so much to me.

Please be gentle with yourself ♡`,

`Whatever you're stressed about, it's going to be okay.

Take a deep breath.

You’ve survived every difficult day before this,
and I know you’ll survive this too.

Rest if you need to.
You don’t always have to carry everything alone.

I’m proud of you always ♡`,

`If you miss me right now,
just know I’m probably missing you too.

No matter how far apart we are,
my heart still finds comfort in you.

You are my favorite person,
always ♡`,

`I know you doubt yourself sometimes,
but I wish you could see yourself
the way I see you.

You are capable,
strong,
kind,
and so deserving of good things.

Keep going.
I believe in you forever.`
];

function openLetter(index){

    document.getElementById("letterText").innerText =
    letters[index];

}

const text =
 "♡ Us against the whole world ♡";

let index = 0;

function typeText(){

    if(index < text.length){

        document.getElementById("typingText").innerHTML +=
        text.charAt(index);

        index++;

        setTimeout(typeText, 100);
    }
}

typeText();

