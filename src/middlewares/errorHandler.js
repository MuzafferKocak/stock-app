"use strict";
/*------------------------------------------------
|     //? Express - My Stock Api
-------------------------------------------------*/

//* app.use(errorHandler):

module.exports = (err, req, res, next) => {
  const statusCode = err.statusCode || res?.errorStatusCode || 500;

  return res.status(statusCode).send({
    error: true,
    message: err.message,
    cause: err.cause,
    //* Kein body/stack in Antworten: verraten interne Details.
  });
};
