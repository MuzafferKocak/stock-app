"use strict";
/*------------------------------------------------
|     //? Express - My Stock Api
-------------------------------------------------*/

const router = require("express").Router();
const product = require("../controllers/product");
const { isLogin } = require("../middlewares/permissions");
/* ------------------------------------------------------- */

//* Alle Produkt-Routen nur fuer eingeloggte User:
router.use(isLogin);

router.route("/").get(product.list).post(product.create);

router
  .route("/:id")
  .get(product.read)
  .put(product.update)
  .patch(product.update)
  .delete(product.delete);

/* ------------------------------------------------------- */
module.exports = router;
