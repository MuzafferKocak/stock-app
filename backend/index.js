"use strict";
/*------------------------------------------------
|     //? Express - My Stock Api
-------------------------------------------------*/

const express = require("express");
const app = express();
const cors = require("cors");

/* ------------------------------------------------------- */
//* Required Modules:

//* envVariables to process.env:
require("dotenv").config();
const HOST = process.env?.HOST || "127.0.0.1";
const PORT = process.env?.PORT || 8001;

//* asyncErrors to errorHandler:
require("express-async-errors");
/* ------------------------------------------------------- */

//* Connect to DB:
const { dbConnection } = require("./src/configs/dbConnection");
dbConnection();
/* ------------------------------------------------------- */

//* Middlewares:

//* CORS: erlaubte Frontend-Adressen (kommagetrennt in CORS_ORIGIN)
const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:3000")
  .split(",")
  .map((origin) => origin.trim());

app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

//* Accept JSON:
app.use(express.json());

//* Check Authentication:
app.use(require("./src/middlewares/authentication"));

//* queryHandler:
app.use(require("./src/middlewares/queryHandler"));

/* ------------------------------------------------------- */
//* Routes:

//* Home Path:
app.all("/", (req, res) => {
  res.send({
    error: false,
    message: "Welcome to My Stock API",
    user: req.user,
  });
});

app.use(require("./src/routes"));

//* Not Found:
app.all("*", (req, res) => {
  res.status(404).send({
    error: true,
    message: "Route is not found",
  });
});

//* errorHandler:
app.use(require("./src/middlewares/errorHandler"));

//* RUN SERVER:
app.listen(PORT, () => console.log(`http://${HOST}:${PORT}`));
