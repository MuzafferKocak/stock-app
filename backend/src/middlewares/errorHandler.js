"use strict";
/*------------------------------------------------
|     //? Express - My Stock Api
-------------------------------------------------*/

//* app.use(errorHandler):

module.exports = (err, req, res, next) => {
  let statusCode = err.statusCode || res?.errorStatusCode || 500;
  let message = err.message;

  //* Doppelter Eintrag (MongoDB-Fehler E11000) verstaendlich melden:
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || "entry";
    statusCode = 409;
    message = `This ${field} already exists.`;
  }

  //* Falsche Eingaben (Mongoose) sind Fehler des Clients -> 400:
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((e) => (e.name === "CastError" ? `Invalid ${e.path}.` : e.message))
      .join(" ");
  }

  //* Ungueltige ID o. ae. (z. B. /products/abc):
  if (err.name === "CastError") {
    statusCode = 400;
    message = `Invalid ${err.path}.`;
  }

  return res.status(statusCode).send({
    error: true,
    message,
    cause: err.cause,
    //* Kein body/stack in Antworten: verraten interne Details.
  });
};
