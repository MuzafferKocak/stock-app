"use strict";
/*------------------------------------------------
|     //? Express - My Stock Api
-------------------------------------------------*/

const Product = require("../models/product");
const Purchase = require("../models/purchase");
const Sale = require("../models/sale");
const { NotFoundError } = require("../errors/customError");
const { ensureNotInUse } = require("../helpers/ensureNotInUse");

//* Statt nur der IDs auch die Namen von Kategorie und Marke mitschicken:
const populate = [
  { path: "categoryId", select: "name" },
  { path: "brandId", select: "name" },
];

module.exports = {
  //* GET /products
  list: async (req, res) => {
    const data = await res.getModelList(Product, {}, populate);

    res.status(200).send({
      error: false,
      details: await res.getModelListDetails(Product),
      data,
    });
  },

  //* POST /products
  create: async (req, res) => {
    //* Bestand nicht von aussen setzen (nur ueber Einkauf/Verkauf):
    delete req.body.quantity;

    const data = await Product.create(req.body);

    res.status(201).send({
      error: false,
      data,
    });
  },

  //* GET /products/:id
  read: async (req, res) => {
    const data = await Product.findOne({ _id: req.params.id }).populate(
      populate
    );
    if (!data) throw new NotFoundError("Product not found");

    res.status(200).send({
      error: false,
      data,
    });
  },

  //* PUT/PATCH /products/:id
  update: async (req, res) => {
    delete req.body.quantity;

    const data = await Product.updateOne({ _id: req.params.id }, req.body, {
      runValidators: true,
    });
    if (!data.matchedCount) throw new NotFoundError("Product not found");

    res.status(202).send({
      error: false,
      data,
      new: await Product.findOne({ _id: req.params.id }).populate(populate),
    });
  },

  //* DELETE /products/:id
  delete: async (req, res) => {
    //* Nicht loeschen, solange es Einkaeufe/Verkaeufe gibt:
    const filter = { productId: req.params.id };
    await ensureNotInUse([
      { model: Purchase, filter, label: "purchases" },
      { model: Sale, filter, label: "sales" },
    ]);

    const data = await Product.deleteOne({ _id: req.params.id });

    res.status(data.deletedCount ? 204 : 404).send({
      error: !data.deletedCount,
      data,
    });
  },
};
