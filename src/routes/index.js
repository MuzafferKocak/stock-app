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

//* firms:
router.use("/firms", require("./firm"));

//* brands:
router.use("/brands", require("./brand"));

//* categories:
router.use("/categories", require("./category"));

//* products:
router.use("/products", require("./product"));

//* purchases:
router.use("/purchases", require("./purchase"));

//* sales:
router.use("/sales", require("./sale"));

/* ------------------------------------------------------- */
module.exports = router;
