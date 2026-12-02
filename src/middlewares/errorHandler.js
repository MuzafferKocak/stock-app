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

  return res.status(statusCode).send({
    error: true,
    message,
    cause: err.cause,
    //* Kein body/stack in Antworten: verraten interne Details.
  });
};
