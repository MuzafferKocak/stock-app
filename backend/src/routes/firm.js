"use strict";
/*------------------------------------------------
|     //? Express - My Stock Api
-------------------------------------------------*/

const router = require("express").Router();
const firm = require("../controllers/firm");
const { isLogin } = require("../middlewares/permissions");
/* ------------------------------------------------------- */

//* Alle Firmen-Routen nur fuer eingeloggte User:
router.use(isLogin);

router.route("/").get(firm.list).post(firm.create);

router
  .route("/:id")
  .get(firm.read)
  .put(firm.update)
  .patch(firm.update)
  .delete(firm.delete);

/* ------------------------------------------------------- */
module.exports = router;
