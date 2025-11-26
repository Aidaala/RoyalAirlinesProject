const welcome = document.querySelector('.main-login');
const overlay = document.querySelector('.overlay');
const login = document.querySelector('.log-in');
const signup = document.querySelector('.sign-up');

function hideAll() {
  [welcome, login, signup, overlay].forEach(popup => popup.classList.add('hide'));
}

function showPopup(popup) {
  hideAll();
  popup.classList.remove('hide');
  overlay.classList.remove('hide');
}

const user = document.querySelector('.login .box');
user.addEventListener('click', () => showPopup(welcome));

const loginCancel = document.querySelector('.log-in .cancel');
loginCancel.addEventListener('click', hideAll);
const welcomeCancel = document.querySelector('.main-login .cancel');
welcomeCancel.addEventListener('click', hideAll);
const signupCancel = document.querySelector('.sign-up .cancel');
signupCancel.addEventListener('click', hideAll);

const logInButton = document.querySelector('.log');
logInButton.addEventListener('click', () => showPopup(login));

const signUpButton = document.querySelector('.sign');
signUpButton.addEventListener('click', () => showPopup(signup));

const logInText = document.querySelector('span.log');
logInText.addEventListener('click', () => showPopup(login));

const signUpText = document.querySelector('span.sign');
signUpText.addEventListener('click', () => showPopup(signup));

const oneway = document.querySelector('.one-way');
const returnbtn = document.querySelector('.return');
const multiplecity = document.querySelector('.multiple-city');

function uncheckAll() {
    [oneway, returnbtn, multiplecity].forEach(option => option.classList.remove('checked'));
}

function Check(option) {
    uncheckAll();
    option.classList.add('checked');
}

oneway.addEventListener('click', () => Check(oneway));
returnbtn.addEventListener('click', () => Check(returnbtn));
multiplecity.addEventListener('click', () => Check(multiplecity));