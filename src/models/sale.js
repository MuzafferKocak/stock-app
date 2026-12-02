"use strict";
/*------------------------------------------------
|     //? Express - My Stock Api
-------------------------------------------------*/

const { mongoose } = require("../configs/dbConnection");
/* ------------------------------------------------------- */

const SaleSchema = new mongoose.Schema(
  {
    //* Wer hat verkauft (setzt das Backend automatisch):
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    //* Wird automatisch vom Produkt uebernommen:
    brandId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Brand",
      required: true,
    },

    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    quantity: {
      type: Number,
      required: true,
      min: 1,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    //* Gesamtpreis = quantity * price (rechnet das Backend aus):
    amount: {
      type: Number,
    },
  },
  {
    collection: "sales",
    timestamps: true,
  }
);

//* Vor jeder Pruefung/Speicherung den Gesamtpreis neu berechnen:
SaleSchema.pre("validate", function (next) {
  this.amount = this.quantity * this.price;
  next();
});

module.exports = mongoose.model("Sale", SaleSchema);
