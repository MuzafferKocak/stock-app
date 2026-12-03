"use strict";
/*------------------------------------------------
|     //? Express - My Stock Api
-------------------------------------------------*/

const { ForbiddenError } = require("../errors/customError");

//* Permissions:
module.exports = {
  isLogin: (req, res, next) => {
    if (req.user && req.user.isActive) return next();
    throw new ForbiddenError("You must log in");
  },

  isAdmin: (req, res, next) => {
    if (req.user && req.user.isActive && req.user.isAdmin) return next();
    throw new ForbiddenError("You must log in and be an Admin");
  },

  isStaff: (req, res, next) => {
    if (req.user && req.user.isActive && (req.user.isStaff || req.user.isAdmin))
      return next();
    throw new ForbiddenError("You must log in and be a Staff");
  },
};
