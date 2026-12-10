import getInputValue from "./components/getInputValue.js";
import isValidEmail from "./components/regex.js";

const login = document.querySelector("#login");
const sign_up = document.querySelector("#sign_up");
let cardHeading = document.getElementById("auth-heading");
const loginForm = document.querySelector("#login-form");
const signUpForm = document.querySelector("#sign-up-form");
const submitSignUp = document.querySelector("#submit-signup");

const selectedAuth = (choice) => {
  login.classList.remove("selected-option", "text-white");
  sign_up.classList.remove("selected-option", "text-white");
  loginForm.classList.remove("hidden");
  signUpForm.classList.remove("hidden");
  let selected = choice === "login" ? login : sign_up;
  let hidden = choice === "sign_up" ? loginForm : signUpForm;
  cardHeading.innerHTML = choice === "login" ? "Login" : "Sign Up";

  selected.classList.add("selected-option", "text-white");
  hidden.classList.add("hidden");
};
login.addEventListener("click", () => {
  selectedAuth("login");
});
sign_up.addEventListener("click", () => {
  selectedAuth("sign_up");
});
selectedAuth("login");

submitSignUp.addEventListener("click", () => handleRegister());

const handleRegister = () => {
  // console.log("Pressed")
  let firstName = getInputValue("firstName");
  let lastName = getInputValue("lastName");
  let email = getInputValue("register-email");
  let password = getInputValue("register-password");
  let confirmPassword = getInputValue("confirmPassword");

  // checks & data cleaning
  if (!firstName) return console.error("Please Enter Your First Name");
  if (!lastName) return console.error("Please Enter Your Last Name");
  if (!email) return console.error("Please Enter Your Email");
  if (!password) return console.error("Please enter a password");
  if (password !== confirmPassword)
    return console.error("Password do not match");

  firstName = firstName.trim();
  lastName = lastName.trim();
  email = email.trim();
  password = password.trim();
  confirmPassword = confirmPassword.trim();

  if (!isValidEmail(email)) return alert("Please enter a valid email");

  console.table({
    firstName,
    lastName,
    email,
    password,
    confirmPassword,
  });
};
