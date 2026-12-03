"use strict";
/*------------------------------------------------
|     //? Express - My Stock Api
-------------------------------------------------*/

//* MongoDB Connection:

const mongoose = require("mongoose");

const dbConnection = function () {
  mongoose
    .connect(process.env.MONGODB)
    .then(() => console.log("* DB Connected * "))
    .catch((err) => console.log("* DB Not Connected * ", err.message));
};

/* ------------------------------------------------------- */
module.exports = {
  mongoose,
  dbConnection,
};
