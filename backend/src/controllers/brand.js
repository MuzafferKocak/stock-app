"use strict";
/*------------------------------------------------
|     //? Express - My Stock Api
-------------------------------------------------*/

const Brand = require("../models/brand");
const Product = require("../models/product");
const Purchase = require("../models/purchase");
const Sale = require("../models/sale");
const { NotFoundError } = require("../errors/customError");
const { ensureNotInUse } = require("../helpers/ensureNotInUse");

module.exports = {
  //* GET /brands
  list: async (req, res) => {
    const data = await res.getModelList(Brand);

    res.status(200).send({
      error: false,
      details: await res.getModelListDetails(Brand),
      data,
    });
  },

  //* POST /brands
  create: async (req, res) => {
    const data = await Brand.create(req.body);

    res.status(201).send({
      error: false,
      data,
    });
  },

  //* GET /brands/:id
  read: async (req, res) => {
    const data = await Brand.findOne({ _id: req.params.id });
    if (!data) throw new NotFoundError("Brand not found");

    res.status(200).send({
      error: false,
      data,
    });
  },

  //* PUT/PATCH /brands/:id
  update: async (req, res) => {
    const data = await Brand.updateOne({ _id: req.params.id }, req.body, {
      runValidators: true,
    });
    if (!data.matchedCount) throw new NotFoundError("Brand not found");

    res.status(202).send({
      error: false,
      data,
      new: await Brand.findOne({ _id: req.params.id }),
    });
  },

  //* DELETE /brands/:id
  delete: async (req, res) => {
    //* Nicht loeschen, solange die Marke noch benutzt wird:
    const filter = { brandId: req.params.id };
    await ensureNotInUse([
      { model: Product, filter, label: "products" },
      { model: Purchase, filter, label: "purchases" },
      { model: Sale, filter, label: "sales" },
    ]);

    const data = await Brand.deleteOne({ _id: req.params.id });

    res.status(data.deletedCount ? 204 : 404).send({
      error: !data.deletedCount,
      data,
    });
  },
};
