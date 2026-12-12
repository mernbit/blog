const login = require("../controllers/login.controller");
const register = require("../controllers/register.controller");

const userRouter = require("express").Router();

userRouter.post("/register", register);
userRouter.post("/login", login);

module.exports = userRouter;
