const left = document.getElementById('left')
const games = JSON.parse(localStorage.getItem('games')) || []
const Price = document.getElementById('Price')
const ErorText = document.getElementById('ErorText')
const backBtn = document.getElementById('back')

if (games.length > 0) {
    ErorText.style.display = 'none'
    ErorText.textContent = 'no game selected'

    let totalSum = 0
    for (let i of games) {
        if (i.price !== "Free") {
            totalSum += Number(i.price.slice(1))
        }
    }
    console.log(totalSum);
    Price.textContent = `$${totalSum.toFixed(2)}`

    games.forEach(game => {
    left.innerHTML += `
        <div>
            <div>
            <img src="${game.image}">
                <div>
                    <h2>${game.name}</h2>
                    <h3>${game.features}</h3>
                </div>
            </div>
            <section>
                <h2>${game.price}</h2>
                <button class="removeToCart" data-id="${game.id}"><img src="../imgs/other/bin.png"></button>
            </section>
        </div>
    `

    const buttons = document.querySelectorAll('.removeToCart');
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const id = Number(button.dataset.id);
            const selectedGame = games.find(game => Number(game.id) === id);
            if (!selectedGame) return;
            let cart  = JSON.parse(localStorage.getItem('games')) || [];
            cart  = cart.filter(game => Number(game.id) !== id)
            localStorage.setItem('games', JSON.stringify(cart))
            window.location.reload()
        });
        
    });
});
} else {
    Price.textContent = '$0'
    ErorText.style.display = 'block'
    ErorText.textContent = 'no game selected'
}

const buyBtn = document.getElementById('buyBtn')
buyBtn.addEventListener('click', ()=>{
    alert('all done')
    localStorage.removeItem('games')
    window.location.reload()
})

backBtn.addEventListener('click', ()=>{
    window.history.back()
})