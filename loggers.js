const winston = require("winston");
const { combine, timestamp, json, prettyPrint, errors } = winston.format;

winston.loggers.add("orderLogger", {
  level: "info",
  format: combine(errors({ stack: true }), timestamp(), json(), prettyPrint()),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({
      filename: "order.log",
    }),
  ],
  defaultMeta: { service: "orderService" },
});

winston.loggers.add("paymentLogger", {
  level: "info",
  format: combine(json(), prettyPrint()),
  transports: [
    new winston.transports.File({
      filename: "payment.log",
    }),
  ],
  defaultMeta: { service: "paymentService" },
});
