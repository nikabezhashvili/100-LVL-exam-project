const eye1 = document.getElementById('eye1')
eye1.addEventListener('click', () => {
    const password = document.getElementById('password')
    if (password.type === 'password') {
        password.type = 'text'
        eye1.src = '../imgs/other/visibility_on.png'
    } else {
        password.type = 'password'
        eye1.src = '../imgs/other/visibility_off.png'
    }
})

const loginForm = document.getElementById('loginForm')
loginForm.addEventListener('submit', (e) => {
    e.preventDefault()

    const allUsers = JSON.parse(localStorage.getItem('users')) || []

    const usernameValue = e.target.username.value
    const emailValue = e.target.email.value
    const passwordValue = e.target.password.value

    const finduser = allUsers.filter(user => user.email === emailValue && user.username === usernameValue)
    console.log(finduser);

    if (finduser.length === 0) {
        const passwordEror = document.getElementById('passwordEror')
        passwordEror.textContent = 'not find'
    } else {
        if (finduser[0].password !== passwordValue) {
            const passwordEror = document.getElementById('passwordEror')
            passwordEror.textContent = 'incorect password'
            return
        } else {
            const passwordEror = document.getElementById('passwordEror')
            passwordEror.textContent = ''

            alert('all done you will go to main page')
            setTimeout(() => {
                window.location.href = 'main.html'
            }, 500);
        }
    }
})