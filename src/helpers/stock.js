"use strict";
/*------------------------------------------------
|     //? Express - My Stock Api
-------------------------------------------------*/

const Product = require("../models/product");
const { NotFoundError, BadRequestError } = require("../errors/customError");

//* Lagerbestand eines Produkts aendern (change > 0: mehr, change < 0: weniger).
//* Der Bestand darf nie unter 0 fallen.
const changeStock = async (productId, change) => {
  if (!change) return;

  const filter = { _id: productId };
  //* Beim Abziehen nur, wenn genug Bestand da ist:
  if (change < 0) filter.quantity = { $gte: -change };

  const result = await Product.updateOne(filter, {
    $inc: { quantity: change },
  });

  if (!result.matchedCount) {
    const exists = await Product.exists({ _id: productId });
    if (!exists) throw new NotFoundError("Product not found");
    throw new BadRequestError("Not enough stock for this change.");
  }
};

module.exports = { changeStock };
