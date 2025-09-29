const Container = document.querySelector('.container');
const LoginBtn = document.querySelector('.login-btn');
const RegisterBtn = document.querySelector('.register-btn');

RegisterBtn.addEventListener('click', () => {
    Container.classList.add('active');
});

LoginBtn.addEventListener('click', () => {
    Container.classList.remove('active');
});