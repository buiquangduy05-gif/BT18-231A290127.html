const icons = ["🍎","🍌","🍇","🍒"];
let cards = [...icons, ...icons];

let first = null;
let second = null;
let lock = false;
let moves = 0;

const board = document.getElementById("board");
const movesText = document.getElementById("moves");
const resetBtn = document.getElementById("reset");

function shuffle(){
  cards.sort(()=>Math.random()-0.5);
}

function createBoard(){
  board.innerHTML="";
  shuffle();

  cards.forEach(icon=>{
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML=`
      <div class="inner">
        <div class="front">?</div>
        <div class="back">${icon}</div>
      </div>
    `;

    card.addEventListener("click",()=>flip(card,icon));
    board.appendChild(card);
  });
}

function flip(card,icon){
  if(lock || card.classList.contains("flip")) return;

  card.classList.add("flip");

  if(!first){
    first={card,icon};
    return;
  }

  second={card,icon};
  moves++;
  movesText.textContent=moves;
  lock=true;

  if(first.icon===second.icon){
    first=null;
    second=null;
    lock=false;
    checkWin();
  }else{
    setTimeout(()=>{
      first.card.classList.remove("flip");
      second.card.classList.remove("flip");
      first=null;
      second=null;
      lock=false;
    },800);
  }
}

function checkWin(){
  const flipped=document.querySelectorAll(".flip");
  if(flipped.length===cards.length){
    setTimeout(()=>alert("🎉 Bạn thắng sau "+moves+" moves!"),300);
  }
}

resetBtn.onclick=()=>{
  moves=0;
  movesText.textContent=0;
  first=null;
  second=null;
  lock=false;
  createBoard();
};

createBoard();
