"use strict";
/*------------------------------------------------
|     //? Express - My Stock Api
-------------------------------------------------*/

const router = require("express").Router();
const sale = require("../controllers/sale");
const { isLogin } = require("../middlewares/permissions");
/* ------------------------------------------------------- */

//* Alle Verkaufs-Routen nur fuer eingeloggte User:
router.use(isLogin);

router.route("/").get(sale.list).post(sale.create);

router
  .route("/:id")
  .get(sale.read)
  .put(sale.update)
  .patch(sale.update)
  .delete(sale.delete);

/* ------------------------------------------------------- */
module.exports = router;
