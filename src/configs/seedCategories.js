"use strict";
/*------------------------------------------------
|     //? Express - My Stock Api
-------------------------------------------------*/

//* Legt eine feste Startliste an Kategorien an.
//* Ausfuehren: npm run seed:categories
//* Kann mehrfach laufen: vorhandene Kategorien werden uebersprungen.

require("dotenv").config();
const { mongoose, dbConnection } = require("./dbConnection");
const Category = require("../models/category");

//* Hier kannst du die Liste anpassen:
const categories = [
  "Electronics",
  "Food",
  "Drinks",
  "Clothing",
  "Furniture",
  "Office",
  "Toys",
  "Cosmetics",
];

(async () => {
  dbConnection();
  await mongoose.connection.asPromise();

  for (const name of categories) {
    //* upsert: nur anlegen, wenn es den Namen noch nicht gibt
    const result = await Category.updateOne(
      { name },
      { $setOnInsert: { name } },
      { upsert: true }
    );
    console.log(result.upsertedCount ? "angelegt:  " : "vorhanden: ", name);
  }

  await mongoose.disconnect();
})();
