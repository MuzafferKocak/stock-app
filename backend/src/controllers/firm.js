"use strict";
/*------------------------------------------------
|     //? Express - My Stock Api
-------------------------------------------------*/

const Firm = require("../models/firm");
const Purchase = require("../models/purchase");
const { NotFoundError } = require("../errors/customError");
const { ensureNotInUse } = require("../helpers/ensureNotInUse");

module.exports = {
  //* GET /firms
  list: async (req, res) => {
    const data = await res.getModelList(Firm);

    res.status(200).send({
      error: false,
      details: await res.getModelListDetails(Firm),
      data,
    });
  },

  //* POST /firms
  create: async (req, res) => {
    const data = await Firm.create(req.body);

    res.status(201).send({
      error: false,
      data,
    });
  },

  //* GET /firms/:id
  read: async (req, res) => {
    const data = await Firm.findOne({ _id: req.params.id });
    if (!data) throw new NotFoundError("Firm not found");

    res.status(200).send({
      error: false,
      data,
    });
  },

  //* PUT/PATCH /firms/:id
  update: async (req, res) => {
    const data = await Firm.updateOne({ _id: req.params.id }, req.body, {
      runValidators: true,
    });
    if (!data.matchedCount) throw new NotFoundError("Firm not found");

    res.status(202).send({
      error: false,
      data,
      new: await Firm.findOne({ _id: req.params.id }),
    });
  },

  //* DELETE /firms/:id
  delete: async (req, res) => {
    //* Nicht loeschen, solange es Einkaeufe von dieser Firma gibt:
    await ensureNotInUse([
      { model: Purchase, filter: { firmId: req.params.id }, label: "purchases" },
    ]);

    const data = await Firm.deleteOne({ _id: req.params.id });

    res.status(data.deletedCount ? 204 : 404).send({
      error: !data.deletedCount,
      data,
    });
  },
};
