const userRouter = require("./user.routes");

const routes = (app) => {
  app.use("/api", userRouter);
};

module.exports = routes;
