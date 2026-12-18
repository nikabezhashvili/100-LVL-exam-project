const myForm = document.getElementById('myForm')
console.log(myForm);

const eye1 = document.getElementById('eye1')
const eye2 = document.getElementById('eye2')

eye1.addEventListener('click',()=>{
    const password = document.getElementById('password')
    if (password.type === 'password') {
        password.type = 'text'
        eye1.src = '../imgs/other/visibility_on.png'
    } else {
        password.type = 'password'
        eye1.src = '../imgs/other/visibility_off.png'
    }
})

eye2.addEventListener('click',()=>{
    const Confrim_password = document.getElementById('Confrim_password')
    if (Confrim_password.type === 'password') {
        Confrim_password.type = 'text'
        eye2.src = '../imgs/other/visibility_on.png'
    } else {
        Confrim_password.type = 'password'
        eye2.src = '../imgs/other/visibility_off.png'
    }
})

myForm.addEventListener('submit',(e)=>{
    e.preventDefault()
    
    const username = e.target.username.value
    const email = e.target.email.value
    const password = e.target.password.value
    const Confrim_password = e.target.Confrim_password.value

//! ---------- ⬇️ ვალიდაცია ⬇️ ----------

    if (username.length <= 2) {
        const usernameEror = document.getElementById('usernameEror')
        usernameEror.textContent = 'User name lenght shoud be more then 2 simbol'
        usernameEror.style.marginTop = '5px'
        return
    } else {
        const usernameEror = document.getElementById('usernameEror')
        usernameEror.textContent = ''
        usernameEror.style.marginTop = '0'
    }

    if (!email.includes('@')) {
        const emailEror = document.getElementById('emailEror')
        emailEror.textContent = 'enter corect email'
        return
    } else {
        const emailEror = document.getElementById('emailEror')
        emailEror.textContent = ''
    }

    if (password.length <= 8) {
        const passwordEror = document.getElementById('passwordEror')
        passwordEror.textContent = 'passwork length should be more then 8 simbolo'
        return
    } else {
        const passwordEror = document.getElementById('passwordEror')
        passwordEror.textContent = ''
    }

    if (Confrim_password !== password) {
        const ConfrimPasswordEror = document.getElementById('ConfrimPasswordEror')
        ConfrimPasswordEror.textContent = 'wrong password'
        return
    } else {
        const ConfrimPasswordEror = document.getElementById('ConfrimPasswordEror')
        ConfrimPasswordEror.textContent = ''
    }

//! ---------- ⬇️ localstorage ⬇️ ----------

    const users = JSON.parse(localStorage.getItem('users')) || []
    const newUser = {
        username: username,
        email: email,
        password: password
    }
    users.push(newUser)
    localStorage.setItem('users',JSON.stringify(users))

    alert('you are register')
    setTimeout(() => {
        window.location.href = './html/login.html'
    }, 1000);
})