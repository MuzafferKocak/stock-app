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
    //* Details nur lokal anzeigen, nicht online:
    ...(process.env.NODE_ENV === "development" && {
      body: req.body,
      stack: err.stack,
    }),
  });
};
