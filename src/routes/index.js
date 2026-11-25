"use strict";
/*------------------------------------------------
|     //? Express - My Stock Api
-------------------------------------------------*/

const router = require("express").Router();
/* ------------------------------------------------------- */

//* auth:
router.use("/auth", require("./auth"));

//* users:
router.use("/users", require("./user"));

/* ------------------------------------------------------- */
module.exports = router;
