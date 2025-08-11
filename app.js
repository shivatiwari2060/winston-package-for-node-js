require("./loggers");

const winston = require("winston");
const paymentLogger = winston.loggers.get("paymentLogger");
const orderLogger = winston.loggers.get("orderLogger");

paymentLogger.info("Payment received");
orderLogger.error("order failed");

let requestHandler = (path) => {
  const profiler = paymentLogger.startTimer();

  //   request processing logic
  const ONE_BILLION = 1000000000;
  for (let i = 0; i < ONE_BILLION; i++) {
    j = i * 2;
  }

  profiler.done({
    message: `Request processed for ${path}`,
  });
};
requestHandler("/payment");
