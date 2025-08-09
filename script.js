const quotes=["Stay curious!",
    "Code is like humor. When you have to explain it, it’s bad.",
    "Debugging is like being the detective in a crime movie where you are also the murderer.",
    "If debugging is the process of removing software bugs, then programming must be the process of putting them in.",
    "If you want to know what a programmer is doing, you should watch them program. If you want to know how good they are, you should watch them debug.",
    "Dream big. Start small. Act now."
];

const quote= document.getElementById("quote");
const button =document.getElementById("quote-button");

function getRandomQuote(){
    const randomIndex= Math.floor(Math.random()* quotes.length);
    quote.innerText=quotes[randomIndex];
}

button.addEventListener("click", getRandomQuote);
