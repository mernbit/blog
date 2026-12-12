import pulse from "./components/callApi.js";
import getInputValue from "./components/getInputValue.js";
import isValidEmail from "./components/regex.js";

const login = document.querySelector("#login");
const sign_up = document.querySelector("#sign_up");
let cardHeading = document.getElementById("auth-heading");
const loginForm = document.querySelector("#login-form");
const signUpForm = document.querySelector("#sign-up-form");
const submitSignUp = document.querySelector("#submit-signup");
const submitLogin = document.querySelector("#submit-login");
const submitButton = document.querySelector(".submit-btn");

let isDisabled = false;

submitButton.classList.toggle("bg-secondary", isDisabled);
submitButton.classList.toggle("bg-primary", !isDisabled);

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
submitLogin.addEventListener("click", () => handleLogin());

const handleLogin = async () => {
  isDisabled = true;
  try {
    let email = getInputValue("login-email");
    let password = getInputValue("login-password");

    // checks & data cleaning
    if (!email) return console.error("Please Enter Your Email");
    if (!password) return console.error("Please enter a password");

    email = email.trim();
    password = password.trim();

    if (!isValidEmail(email)) return alert("Please enter a valid email");

    const formData = {
      email,
      password,
    };
    const res = await pulse.post("login", formData);
    console.table(res);
  } catch (error) {
    console.error(error);
  } finally {
    isDisabled = false;
  }
};

const handleRegister = async () => {
  isDisabled = true;
  try {
    let firstName = getInputValue("firstName");
    let lastName = getInputValue("lastName");
    let email = getInputValue("register-email");
    let username = getInputValue("register-username");
    let password = getInputValue("register-password");
    let confirmPassword = getInputValue("confirmPassword");

    // checks & data cleaning
    if (!firstName) return console.error("Please enter your first name");
    if (!lastName) return console.error("Please enter your last name");
    if (!email) return console.error("Please enter your email");
    if (!username) return console.log("Please enter a username");
    if (!password) return console.error("Please enter a password");
    if (password !== confirmPassword)
      return console.error("Password do not match");

    firstName = firstName.trim();
    lastName = lastName.trim();
    email = email.trim();
    username = username.trim();
    password = password.trim();
    confirmPassword = confirmPassword.trim();

    if (!isValidEmail(email)) return alert("Please enter a valid email");

    const formData = {
      firstName,
      lastName,
      username,
      email,
      password,
      confirmPassword,
    };

    const response = await pulse.post("register", formData);
    console.log(response);
  } catch (error) {
    console.log(error);
  } finally {
    isDisabled = false;
  }
};
