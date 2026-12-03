"use strict";
/*------------------------------------------------
|     //? Express - My Stock Api
-------------------------------------------------*/

const User = require("../models/user");
const Token = require("../models/token");
const passwordEncrypt = require("../helpers/passwordEncrypt");
const {
  BadRequestError,
  UnauthorizedError,
  ForbiddenError,
} = require("../errors/customError");

module.exports = {
  //* POST /auth/login  body: { username oder email, password }
  login: async (req, res) => {
    const { username, email, password } = req.body;

    if (!((username || email) && password)) {
      throw new BadRequestError("Please enter username or email and password.");
    }

    const user = await User.findOne(username ? { username } : { email });

    if (!user || user.password !== passwordEncrypt(password)) {
      throw new UnauthorizedError("Wrong username/email or password.");
    }

    if (!user.isActive) {
      throw new ForbiddenError("User is inactive.");
    }

    //* Simple Token (ein Token pro User):
    let tokenData = await Token.findOne({ userId: user._id });

    if (!tokenData) {
      tokenData = await Token.create({
        userId: user._id,
        token: passwordEncrypt(user._id + Date.now()),
      });
    }

    res.status(200).send({
      error: false,
      token: tokenData.token,
      user,
    });
  },

  //* GET /auth/logout  Header: Authorization: Token <tokenKey>
  logout: async (req, res) => {
    const auth = req.headers?.authorization || null;
    const tokenKey = auth ? auth.split(" ") : null;

    let deleted = { deletedCount: 0 };
    if (tokenKey && tokenKey[0] == "Token" && tokenKey[1]) {
      deleted = await Token.deleteOne({ token: tokenKey[1] });
    }

    res.send({
      error: false,
      message: deleted.deletedCount ? "Logout was OK" : "No token to delete",
    });
  },
};
