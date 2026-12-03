"use strict";
/*------------------------------------------------
|     //? Express - My Stock Api
-------------------------------------------------*/

const { mongoose } = require("../configs/dbConnection");
/* ------------------------------------------------------- */

const PurchaseSchema = new mongoose.Schema(
  {
    //* Wer hat eingekauft (setzt das Backend automatisch):
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    firmId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Firm",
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
    collection: "purchases",
    timestamps: true,
  }
);

//* Vor jeder Pruefung/Speicherung den Gesamtpreis neu berechnen:
PurchaseSchema.pre("validate", function (next) {
  this.amount = this.quantity * this.price;
  next();
});

module.exports = mongoose.model("Purchase", PurchaseSchema);
