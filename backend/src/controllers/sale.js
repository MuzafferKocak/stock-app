"use strict";
/*------------------------------------------------
|     //? Express - My Stock Api
-------------------------------------------------*/

const Sale = require("../models/sale");
const Product = require("../models/product");
const { changeStock } = require("../helpers/stock");
const { NotFoundError, BadRequestError } = require("../errors/customError");

//* Namen statt nur IDs mitschicken:
const populate = [
  { path: "userId", select: "username" },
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
  //* GET /sales
  list: async (req, res) => {
    const data = await res.getModelList(Sale, {}, populate);

    res.status(200).send({
      error: false,
      details: await res.getModelListDetails(Sale),
      data,
    });
  },

  //* POST /sales
  create: async (req, res) => {
    removeProtectedFields(req.body);

    const sale = new Sale({
      ...req.body,
      userId: req.user._id,
      brandId: await getProductBrand(req.body.productId),
    });

    //* Erst pruefen, dann Bestand senken (nur wenn genug da), dann speichern:
    await sale.validate();
    await changeStock(sale.productId, -sale.quantity);
    await sale.save();

    res.status(201).send({
      error: false,
      data: sale,
    });
  },

  //* GET /sales/:id
  read: async (req, res) => {
    const data = await Sale.findOne({ _id: req.params.id }).populate(populate);
    if (!data) throw new NotFoundError("Sale not found");

    res.status(200).send({
      error: false,
      data,
    });
  },

  //* PUT/PATCH /sales/:id
  update: async (req, res) => {
    removeProtectedFields(req.body);

    const sale = await Sale.findOne({ _id: req.params.id });
    if (!sale) throw new NotFoundError("Sale not found");

    //* Alte Werte merken:
    const oldProductId = sale.productId;
    const oldQuantity = sale.quantity;

    //* Neue Werte uebernehmen und pruefen:
    sale.set(req.body);
    if (req.body.productId) {
      sale.brandId = await getProductBrand(req.body.productId);
    }
    await sale.validate();

    //* Bestand anpassen (umgekehrt wie beim Einkauf):
    if (String(oldProductId) === String(sale.productId)) {
      //* Gleiches Produkt: mehr verkauft -> weniger Bestand
      await changeStock(sale.productId, oldQuantity - sale.quantity);
    } else {
      //* Anderes Produkt: alte Menge zurueck, neue Menge abziehen
      await changeStock(oldProductId, oldQuantity);
      try {
        await changeStock(sale.productId, -sale.quantity);
      } catch (error) {
        await changeStock(oldProductId, -oldQuantity); //* rueckgaengig machen
        throw error;
      }
    }

    await sale.save();

    res.status(202).send({
      error: false,
      new: await Sale.findOne({ _id: req.params.id }).populate(populate),
    });
  },

  //* DELETE /sales/:id
  delete: async (req, res) => {
    const sale = await Sale.findOne({ _id: req.params.id });
    if (!sale) throw new NotFoundError("Sale not found");

    //* Verkaufte Menge kommt zurueck ins Lager:
    await changeStock(sale.productId, sale.quantity);
    await Sale.deleteOne({ _id: sale._id });

    res.status(204).send();
  },
};
