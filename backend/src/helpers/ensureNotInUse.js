"use strict";
/*------------------------------------------------
|     //? Express - My Stock Api
-------------------------------------------------*/

const { ConflictError } = require("../errors/customError");

//* Bricht ab, wenn noch andere Daten auf den Eintrag verweisen.
//* checks: [{ model, filter, label }, ...]
const ensureNotInUse = async (checks) => {
  for (const { model, filter, label } of checks) {
    if (await model.exists(filter)) {
      throw new ConflictError(`Cannot delete: still used in ${label}.`);
    }
  }
};

module.exports = { ensureNotInUse };
