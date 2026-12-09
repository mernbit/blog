const login = document.querySelector("#login");
const sign_up = document.querySelector("#sign_up");
let cardHeading =  document.getElementById("auth-heading");
const loginForm = document.querySelector("#login-form");
const signUpForm = document.querySelector("#sign-up-form")

const selectedAuth = (choice) => {
    
  login.classList.remove("selected-option", "text-white");
  sign_up.classList.remove("selected-option", "text-white");

  let selected = choice === "login" ? login : sign_up;
  cardHeading.innerHTML = choice === "login" ? "Login" : "Sign Up";

  selected.classList.add("selected-option", "text-white");
};
login.addEventListener("click", () => {
  selectedAuth("login");
});
sign_up.addEventListener("click", () => {
  selectedAuth("sign_up");
});
selectedAuth("login");
   

