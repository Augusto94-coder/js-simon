// Numeri interi casuali in [min, max]
function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Crea N numeri casuali univoci in [min, max] 
function uniqueRandomNumbers(n, min, max) {
    const out = [];
    while (out.length < n) {
        const r = rand(min, max);
        let exists = false;
        for (let i = 0; i < out.length; i++) {
            if (out[i] === r) { exists = true; break; }
        }
        if (!exists) out.push(r);
    }
    return out;
}

// Intersezione tra due array di numeri (ordine irrilevante, senza duplicati) 
function intersect(a, b) {
    const res = [];
    for (let i = 0; i < a.length; i++) {
        const x = a[i];
        // evita duplicati di 'a' nell'output
        let alreadyIn = false;
        for (let k = 0; k < res.length; k++) {
            if (res[k] === x) { alreadyIn = true; break; }
        }
        if (alreadyIn) continue;

        // verifica presenza in 'b'
        let inB = false;
        for (let j = 0; j < b.length; j++) {
            if (b[j] === x) { inB = true; break; }
        }
        if (inB) res.push(x);
    }
    return res;
}

// Costanti
const TOTAL = 5, MIN = 1, MAX = 50, SECONDS = 15;

// DOM
const countdownEl = document.getElementById("countdown");
const instructions = document.getElementById("instructions");
const numbersList = document.getElementById("numbers-list");
const form = document.getElementById("answers-form");
const inputs = form.querySelectorAll("input[type='number']");
const messageEl = document.getElementById("message");

let secret = uniqueRandomNumbers(TOTAL, MIN, MAX);

// 1) Mostra i numeri 
{
    let num = "";
    for (let i = 0; i < secret.length; i++) {
        num += "<li>" + secret[i] + "</li>";
    }
    numbersList.innerHTML = num;
}

// 2) Countdown semplice
let t = SECONDS;
countdownEl.textContent = t;
const timer = setInterval(() => {
    t--;
    countdownEl.textContent = t;
    if (t <= 0) {
        clearInterval(timer);

        // 3) Scaduto: nasconde numeri e mostra form

        numbersList.innerHTML = "";
        countdownEl.textContent = "";
        instructions.textContent = "Inserisci i numeri che hai visto (ordine libero).";
        form.classList.remove("d-none");
        inputs[0].focus();
    }
}, 1000);

// 4) Submit: validazione minima + confronto tra array
form.addEventListener("submit", (e) => {
    e.preventDefault();
    messageEl.classList.remove("text-success", "text-danger");
    messageEl.textContent = "";


    // Leggi i valori 
    const values = [];
    for (let i = 0; i < inputs.length; i++) {
        values.push(Number(inputs[i].value));
    }


    // 5) Confronto tra i due array: quante e quali in comune
    const guessed = intersect(values, secret);
    messageEl.classList.add("text-success");

    // costruzione messaggio del risultato 
    let guessedStr;
    if (guessed.length) {
        guessedStr = guessed.join(", ");
    } else {
        guessedStr = "—";
    }

    messageEl.innerHTML =
        "Hai indovinato <strong>" + guessed.length + "</strong> su " + TOTAL + ".<br>" +
        "Da ricordare: <strong>" + secret.join(", ") + "</strong><br>" +
        "Indovinati: <strong>" + guessedStr + "</strong>";

    // Facoltativo: blocca il form dopo il risultato
    for (let i = 0; i < inputs.length; i++) {
        inputs[i].disabled = true;
    }
    form.querySelector("button").disabled = true;
});