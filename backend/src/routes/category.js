"use strict";
/*------------------------------------------------
|     //? Express - My Stock Api
-------------------------------------------------*/

const router = require("express").Router();
const category = require("../controllers/category");
const { isLogin } = require("../middlewares/permissions");
/* ------------------------------------------------------- */

//* Alle Kategorie-Routen nur fuer eingeloggte User:
router.use(isLogin);

router.route("/").get(category.list).post(category.create);

router
  .route("/:id")
  .get(category.read)
  .put(category.update)
  .patch(category.update)
  .delete(category.delete);

/* ------------------------------------------------------- */
module.exports = router;
