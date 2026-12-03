"use strict";
/*------------------------------------------------
|     //? Express - My Stock Api
-------------------------------------------------*/

const User = require("../models/user");
const Token = require("../models/token");
const passwordEncrypt = require("../helpers/passwordEncrypt");
const { ForbiddenError, NotFoundError } = require("../errors/customError");

//* Nur Admins dürfen Rechte (isAdmin, isStaff, isActive) setzen:
const removeRights = (body, user) => {
  if (!user?.isAdmin) {
    delete body.isAdmin;
    delete body.isStaff;
    delete body.isActive;
  }
};

//* Darf der eingeloggte User diesen User sehen/ändern?
const checkOwnerOrAdmin = (req) => {
  if (!(req.user.isAdmin || String(req.user._id) === req.params.id)) {
    throw new ForbiddenError("You can only access your own account.");
  }
};

module.exports = {
  //* GET /users (Admin)
  list: async (req, res) => {
    const data = await res.getModelList(User);

    res.status(200).send({
      error: false,
      details: await res.getModelListDetails(User),
      data,
    });
  },

  //* POST /users (Registrieren, öffentlich)
  create: async (req, res) => {
    removeRights(req.body, req.user);

    const data = await User.create(req.body);

    //* Direkt einloggen: Token erstellen
    const tokenData = await Token.create({
      userId: data._id,
      token: passwordEncrypt(data._id + Date.now()),
    });

    res.status(201).send({
      error: false,
      token: tokenData.token,
      data,
    });
  },

  //* GET /users/:id (eigener Account oder Admin)
  read: async (req, res) => {
    checkOwnerOrAdmin(req);

    const data = await User.findOne({ _id: req.params.id });
    if (!data) throw new NotFoundError("User not found");

    res.status(200).send({
      error: false,
      data,
    });
  },

  //* PUT/PATCH /users/:id (eigener Account oder Admin)
  update: async (req, res) => {
    checkOwnerOrAdmin(req);
    removeRights(req.body, req.user);

    const data = await User.updateOne({ _id: req.params.id }, req.body, {
      runValidators: true,
    });

    res.status(202).send({
      error: false,
      data,
      new: await User.findOne({ _id: req.params.id }),
    });
  },

  //* DELETE /users/:id (Admin)
  delete: async (req, res) => {
    const data = await User.deleteOne({ _id: req.params.id });
    await Token.deleteMany({ userId: req.params.id });

    res.status(data.deletedCount ? 204 : 404).send({
      error: !data.deletedCount,
      data,
    });
  },
};
