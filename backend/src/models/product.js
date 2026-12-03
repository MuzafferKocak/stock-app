"use strict";
/*------------------------------------------------
|     //? Express - My Stock Api
-------------------------------------------------*/

const { mongoose } = require("../configs/dbConnection");
/* ------------------------------------------------------- */

const ProductSchema = new mongoose.Schema(
  {
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    brandId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Brand",
      required: true,
    },

    name: {
      type: String,
      trim: true,
      required: true,
    },

    //* Lagerbestand: aendert sich nur durch Einkaeufe (+) und Verkaeufe (-)
    quantity: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    collection: "products",
    timestamps: true,
  }
);

//* Ein Produktname darf pro Marke nur einmal vorkommen:
ProductSchema.index({ name: 1, brandId: 1 }, { unique: true });

module.exports = mongoose.model("Product", ProductSchema);
