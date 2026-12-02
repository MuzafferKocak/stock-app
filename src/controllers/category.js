"use strict";
/*------------------------------------------------
|     //? Express - My Stock Api
-------------------------------------------------*/

const Category = require("../models/category");
const Product = require("../models/product");
const { NotFoundError } = require("../errors/customError");
const { ensureNotInUse } = require("../helpers/ensureNotInUse");

module.exports = {
  //* GET /categories
  list: async (req, res) => {
    const data = await res.getModelList(Category);

    res.status(200).send({
      error: false,
      details: await res.getModelListDetails(Category),
      data,
    });
  },

  //* POST /categories
  create: async (req, res) => {
    const data = await Category.create(req.body);

    res.status(201).send({
      error: false,
      data,
    });
  },

  //* GET /categories/:id
  read: async (req, res) => {
    const data = await Category.findOne({ _id: req.params.id });
    if (!data) throw new NotFoundError("Category not found");

    res.status(200).send({
      error: false,
      data,
    });
  },

  //* PUT/PATCH /categories/:id
  update: async (req, res) => {
    const data = await Category.updateOne({ _id: req.params.id }, req.body, {
      runValidators: true,
    });
    if (!data.matchedCount) throw new NotFoundError("Category not found");

    res.status(202).send({
      error: false,
      data,
      new: await Category.findOne({ _id: req.params.id }),
    });
  },

  //* DELETE /categories/:id
  delete: async (req, res) => {
    //* Nicht loeschen, solange es Produkte in dieser Kategorie gibt:
    await ensureNotInUse([
      { model: Product, filter: { categoryId: req.params.id }, label: "products" },
    ]);

    const data = await Category.deleteOne({ _id: req.params.id });

    res.status(data.deletedCount ? 204 : 404).send({
      error: !data.deletedCount,
      data,
    });
  },
};
