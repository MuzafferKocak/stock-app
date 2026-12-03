"use strict";
/*------------------------------------------------
|     //? Express - My Stock Api
-------------------------------------------------*/

const router = require("express").Router();
const purchase = require("../controllers/purchase");
const { isLogin } = require("../middlewares/permissions");
/* ------------------------------------------------------- */

//* Alle Einkaufs-Routen nur fuer eingeloggte User:
router.use(isLogin);

router.route("/").get(purchase.list).post(purchase.create);

router
  .route("/:id")
  .get(purchase.read)
  .put(purchase.update)
  .patch(purchase.update)
  .delete(purchase.delete);

/* ------------------------------------------------------- */
module.exports = router;
