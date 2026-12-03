"use strict";
/*------------------------------------------------
|     //? Express - My Stock Api
-------------------------------------------------*/

const router = require("express").Router();
const brand = require("../controllers/brand");
const { isLogin } = require("../middlewares/permissions");
/* ------------------------------------------------------- */

//* Alle Marken-Routen nur fuer eingeloggte User:
router.use(isLogin);

router.route("/").get(brand.list).post(brand.create);

router
  .route("/:id")
  .get(brand.read)
  .put(brand.update)
  .patch(brand.update)
  .delete(brand.delete);

/* ------------------------------------------------------- */
module.exports = router;
