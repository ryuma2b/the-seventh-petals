let page = 0;

function nextPage(){
    page++;

    const title = document.getElementById("title");
    const text = document.getElementById("text");
    const img = document.getElementById("mainImage");
    const buttons = document.getElementById("buttons");

    // ROSE DAY
    if(page === 1){
        title.innerText = "Rose Day 🌹";
        text.innerText = "Accept this rose as a token of how special you are to me.";
        img.src = "roseday.png";
        buttons.innerHTML = `<button onclick="nextPage()">Continue ❤️</button>`;
    }

    // PROPOSE DAY
    else if(page === 2){
        title.innerText = "Propose Day 💍";
        text.innerText = "Will you stay by my side, today and always?";
        img.src = "proposeday.gif";
        buttons.innerHTML = `<button onclick="nextPage()">Yes ❤️</button>`;
    }

    // CHOCOLATE DAY
    else if(page === 3){
        title.innerText = "Chocolate Day 🍫";
        text.innerText = "For the sweetness you bring into my life.";
        img.src = "chocolateday.png";
        buttons.innerHTML = `<button onclick="nextPage()">Yumm 😋</button>`;
    }

    // TEDDY DAY
    else if(page === 4){
        title.innerText = "Teddy Day 🧸";
        text.innerText = "A teddy for when I’m not around to hug you.";
        img.src = "teddyday.gif";
        buttons.innerHTML = `<button onclick="nextPage()">Cutee 🧸</button>`;
    }

    // PROMISE DAY
    else if(page === 5){
        title.innerText = "Promise Day 🤝";
        text.innerText = "I promise to always be there for you.";
        img.src = "promiseday.png";
        buttons.innerHTML = `<button onclick="nextPage()">I trust you ❤️</button>`;
    }

    // HUG DAY
    else if(page === 6){
        title.innerText = "Hug Day 🤗";
        text.innerText = "Here’s a warm hug just for you.";
        img.src = "hugday.png";
        buttons.innerHTML = `<button onclick="nextPage()">Hug back 🤗</button>`;
    }

    // KISS DAY
    else if(page === 7){
        title.innerText = "Kiss Day 😘";
        text.innerText = "A gentle kiss filled with love.";
        img.src = "kissday.jpg";
        buttons.innerHTML = `<button onclick="nextPage()">Blush 😊</button>`;
    }

    // VALENTINE DAY
    else if(page === 8){
        title.innerText = "Happy Valentine’s Day ❤️";
        text.innerText = "You are the most beautiful part of my life.";
        img.src = "valentineday1.jpg";
        buttons.innerHTML = `<button onclick="nextPage()">More ❤️</button>`;
    }

    else if(page === 9){
        img.src = "valentineday2.jpg";
        buttons.innerHTML = `<button onclick="nextPage()">More ❤️</button>`;
    }

    else if(page === 10){
        img.src = "valentineday3.jpg";
        buttons.innerHTML = `<button onclick="nextPage()">Last One ❤️</button>`;
    }

    else if(page === 11){
        img.src = "valentineday4.png";
        title.innerText = "Forever Us ❤️";
        text.innerText = "And this is just the beginning of our story.";
        buttons.innerHTML = `<button onclick="location.reload()">Start Again 🔁</button>`;
    }
}
