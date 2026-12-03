"use strict";
/*------------------------------------------------
|     //? Express - My Stock Api
-------------------------------------------------*/

const Purchase = require("../models/purchase");
const Product = require("../models/product");
const { changeStock } = require("../helpers/stock");
const { NotFoundError, BadRequestError } = require("../errors/customError");

//* Namen statt nur IDs mitschicken:
const populate = [
  { path: "userId", select: "username" },
  { path: "firmId", select: "name" },
  { path: "brandId", select: "name" },
  { path: "productId", select: "name" },
];

//* Felder, die niemand von aussen setzen darf:
const removeProtectedFields = (body) => {
  delete body.userId;
  delete body.brandId; //* kommt immer vom Produkt
  delete body.amount; //* rechnet das Backend aus
};

//* Produkt suchen und dessen Marke zurueckgeben:
const getProductBrand = async (productId) => {
  //* Ohne ID wuerde findOne irgendein Produkt finden:
  if (!productId) throw new BadRequestError("productId is required");
  const product = await Product.findOne({ _id: productId });
  if (!product) throw new NotFoundError("Product not found");
  return product.brandId;
};

module.exports = {
  //* GET /purchases
  list: async (req, res) => {
    const data = await res.getModelList(Purchase, {}, populate);

    res.status(200).send({
      error: false,
      details: await res.getModelListDetails(Purchase),
      data,
    });
  },

  //* POST /purchases
  create: async (req, res) => {
    removeProtectedFields(req.body);

    const purchase = new Purchase({
      ...req.body,
      userId: req.user._id,
      brandId: await getProductBrand(req.body.productId),
    });

    //* Erst pruefen, dann Bestand erhoehen, dann speichern:
    await purchase.validate();
    await changeStock(purchase.productId, purchase.quantity);
    await purchase.save();

    res.status(201).send({
      error: false,
      data: purchase,
    });
  },

  //* GET /purchases/:id
  read: async (req, res) => {
    const data = await Purchase.findOne({ _id: req.params.id }).populate(
      populate
    );
    if (!data) throw new NotFoundError("Purchase not found");

    res.status(200).send({
      error: false,
      data,
    });
  },

  //* PUT/PATCH /purchases/:id
  update: async (req, res) => {
    removeProtectedFields(req.body);

    const purchase = await Purchase.findOne({ _id: req.params.id });
    if (!purchase) throw new NotFoundError("Purchase not found");

    //* Alte Werte merken:
    const oldProductId = purchase.productId;
    const oldQuantity = purchase.quantity;

    //* Neue Werte uebernehmen und pruefen:
    purchase.set(req.body);
    if (req.body.productId) {
      purchase.brandId = await getProductBrand(req.body.productId);
    }
    await purchase.validate();

    //* Bestand anpassen:
    if (String(oldProductId) === String(purchase.productId)) {
      //* Gleiches Produkt: nur die Differenz
      await changeStock(purchase.productId, purchase.quantity - oldQuantity);
    } else {
      //* Anderes Produkt: alte Menge abziehen, neue Menge dazu
      await changeStock(oldProductId, -oldQuantity);
      try {
        await changeStock(purchase.productId, purchase.quantity);
      } catch (error) {
        await changeStock(oldProductId, oldQuantity); //* rueckgaengig machen
        throw error;
      }
    }

    await purchase.save();

    res.status(202).send({
      error: false,
      new: await Purchase.findOne({ _id: req.params.id }).populate(populate),
    });
  },

  //* DELETE /purchases/:id
  delete: async (req, res) => {
    const purchase = await Purchase.findOne({ _id: req.params.id });
    if (!purchase) throw new NotFoundError("Purchase not found");

    //* Eingekaufte Menge wieder vom Bestand abziehen:
    await changeStock(purchase.productId, -purchase.quantity);
    await Purchase.deleteOne({ _id: purchase._id });

    res.status(204).send();
  },
};
