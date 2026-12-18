//! კომენტარები და  სლაიდერი

const ViewAllFeedbackBtn = document.getElementById('ViewAllFeedbackBtn');
const feedbacks = document.querySelectorAll("#feedback .feedback");
const btnus3 = document.getElementById("btnus3");
const btnus4 = document.getElementById("btnus4");

let currentIndex = 0;
let viewAll = false;

function showFeedbacks() {
    feedbacks.forEach(feedback => {
        feedback.style.display = "none";
    });

    for (let i = currentIndex; i < currentIndex + 3; i++) {
        if (feedbacks[i]) {
            feedbacks[i].style.display = "flex";
        }
    }
}
showFeedbacks();

ViewAllFeedbackBtn.addEventListener('click', () => {
    viewAll = !viewAll;

    if (viewAll) {
        feedbacks.forEach(feedback => {
            feedback.style.display = "flex";
        });
    } else {
        showFeedbacks();
    }
});

btnus4.addEventListener("click", () => {
    if (viewAll) return;

    if (currentIndex < feedbacks.length - 3) {
        currentIndex++;
        showFeedbacks();
    }
});

btnus3.addEventListener("click", () => {
    if (viewAll) return;

    if (currentIndex > 0) {
        currentIndex--;
        showFeedbacks();
    }
});


//! ყველა თამაშის ნახვა
const ViewAllGamesBtns = document.getElementById('ViewALLGames')
ViewAllGamesBtns.addEventListener('click', () => {
    window.location.href = '../html/all_games.html'
})

const btns1_btn1 = document.getElementById('btns1_btn1')
const btns1_btn2 = document.getElementById('btns1_btn2')

btns1_btn1.addEventListener('click', () => {
    window.location.href = '../html/shop.html'
})
btns1_btn2.addEventListener('click', () => {
    window.location.href = '../html/all_games.html'
})

const gameContent = document.getElementById('game_content')
const next = document.getElementById('btnus2')
const beckGame = document.getElementById('btnus1')

let id = 0

async function getGames() {
    const response = await fetch("../js/games.json")
    const games = await response.json()

    function showGames() {
        gameContent.innerHTML = ''

        games.slice(id, id + 6).forEach(obj => {
            gameContent.innerHTML += `
                <div>
                    <img src="${obj.image}" alt="">
                    <div class="text">
                        <h3>${obj.name}</h3>
                        <p>${obj.features}</p>
                        <div class="price_and_buy">
                            <h2>${obj.price}</h2>
                            <button class="addToCart" data-id="${obj.id}">
                                <img src="../imgs/other/shoping cart.png" alt="">
                            </button>
                        </div>
                    </div>
                </div>
            `
        })

        const buttons = document.querySelectorAll('.addToCart');
        buttons.forEach(button => {
            button.addEventListener('click', () => {
                const id = Number(button.dataset.id);
                const selectedGame = games.find(game => Number(game.id) === id);

                if (!selectedGame) return;
                const cart = JSON.parse(localStorage.getItem('games')) || [];

                if (!cart.some(game => Number(game.id) === id)) {
                    cart.push(selectedGame);
                    localStorage.setItem('games', JSON.stringify(cart));
                    alert(`Game added: ${selectedGame.name}`);
                } else {
                    alert('Game already in cart!');
                }
            });

        });
    }

    next.addEventListener('click', () => {
        if (id < games.length - 6) {
            id += 1
            showGames()
        } else {
            alert('no games')
        }
    })

    beckGame.addEventListener('click', () => {
        if (id > 0) {
            id -= 1
            showGames()
        } else {
            alert('no games')
        }
    })

    showGames()
}

getGames()