"use strict";
/*------------------------------------------------
|     //? Express - My Stock Api
-------------------------------------------------*/

//* app.use(authentication):
//* Header: "Authorization: Token <tokenKey>"

const Token = require("../models/token");

module.exports = async (req, res, next) => {
  const auth = req.headers?.authorization || null;
  const tokenKey = auth ? auth.split(" ") : null;

  if (tokenKey && tokenKey[0] == "Token" && tokenKey[1]) {
    const tokenData = await Token.findOne({ token: tokenKey[1] }).populate(
      "userId"
    );
    req.user = tokenData ? tokenData.userId : undefined;
  }

  next();
};
