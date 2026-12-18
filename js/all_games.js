const game_cards = document.getElementById('game_cards');

async function getGames() {
    const response = await fetch("../js/games.json");
    const games = await response.json();

    console.log(games);

    games.forEach(obj => {
        game_cards.innerHTML += `
        <div>
            <img src="${obj.image}" alt="">
            <div class="text">
                <h3>${obj.name}</h3>
                <p>${obj.features}</p>
                <div class="price_and_buy">
                    <h2>${obj.price}</h2>
                    <button class="addToCart" data-id="${obj.id}">
                        <img src="../imgs/other/shoping cart.png" alt=""> Add to cart</button>
                </div>
            </div>
        </div>
        `;
    });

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

const goBack = document.getElementById('back');

goBack.addEventListener('click', () => {
    window.history.back()
});

const goShop = document.getElementById('shop');

goShop.addEventListener('click', () => {
    window.location.href = '../html/shop.html';
});

getGames();