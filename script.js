const cardValues = ['🍎', '🍎', '🍌', '🍌', '🍇', '🍇', '🍒', '🍒', '🥑', '🥑', '🍕', '🍕']; 
 cardValues.sort(() => 0.5 - Math.random());

 function printCard(item){
    console.log(it);
    
 }


let firstCard = null;
let secondCard = null;
let lockBoard = false;

function turnOver(card) {
    // Don't allow clicks while checking two cards
    if (lockBoard) return;

    // Don't allow clicking the same card twice
    if (card === firstCard) return;

    card.classList.add("flipped");

    if (!firstCard) {
        // First card
        firstCard = card;
        return;
    }

    // Second card
    secondCard = card;
    lockBoard = true;

    if (firstCard.dataset.values === secondCard.dataset.values) {
        console.log("Match!");

        // Keep matched cards flipped
        setTimeout(() => {
            firstCard.classList.add("card-hidden")
            secondCard.classList.add("card-hidden")

            resetBoard();
        }, 1000);
       
 
    } else {
        console.log("Not a match!");

        // Flip both cards back after a short delay
        setTimeout(() => {
            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");

            resetBoard();
        }, 1000);
    }
}

function resetBoard() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}

const gameBoard = document.querySelector(".game-board");

cardValues.forEach((item) => {
    const card = document.createElement("div");

    card.classList.add("card");
    card.dataset.values = item;

    gameBoard.appendChild(card);

    card.addEventListener("click", () => turnOver(card));
});
