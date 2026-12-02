"use strict";
/*------------------------------------------------
|     //? Express - My Stock Api
-------------------------------------------------*/

const { mongoose } = require("../configs/dbConnection");
const passwordEncrypt = require("../helpers/passwordEncrypt");
const { BadRequestError } = require("../errors/customError");
/* ------------------------------------------------------- */

const UserSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      trim: true,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      trim: true,
      required: true,
    },

    email: {
      type: String,
      trim: true,
      required: true,
      unique: true,
      index: true,
    },

    firstName: String,
    lastName: String,

    isActive: {
      type: Boolean,
      default: true,
    },

    isStaff: {
      type: Boolean,
      default: false,
    },

    isAdmin: {
      type: Boolean,
      default: false,
    },
  },
  {
    collection: "users",
    timestamps: true,
    //* Passwort nie in Antworten mitschicken:
    toJSON: {
      transform: (doc, ret) => {
        delete ret.password;
        return ret;
      },
    },
  }
);

//* Validierung + Passwort verschlüsseln:
const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.]).{8,}$/;

function validateAndEncrypt(data) {
  if (data.email && !emailRegex.test(data.email)) {
    throw new BadRequestError("Email is not valid");
  }

  if (data.password) {
    if (!passwordRegex.test(data.password)) {
      throw new BadRequestError(
        "Password must be at least 8 characters long, including one lowercase letter, one uppercase letter, one number and one special character."
      );
    }
    data.password = passwordEncrypt(data.password);
  }
}

//* Beim Anlegen (create/save):
UserSchema.pre("save", function (next) {
  //* Nur verschlüsseln, wenn das Passwort neu oder geändert ist:
  if (!this.isModified("password")) {
    if (this.email && !emailRegex.test(this.email))
      return next(new BadRequestError("Email is not valid"));
    return next();
  }
  try {
    validateAndEncrypt(this);
    next();
  } catch (error) {
    next(error);
  }
});

//* Beim Ändern (updateOne):
UserSchema.pre("updateOne", function (next) {
  try {
    validateAndEncrypt(this.getUpdate());
    next();
  } catch (error) {
    next(error);
  }
});

module.exports = mongoose.model("User", UserSchema);
