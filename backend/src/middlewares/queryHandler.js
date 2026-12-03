"use strict";
/*------------------------------------------------
|     //? Express - My Stock Api
-------------------------------------------------*/

//* FILTERING & SEARCHING & SORTING & PAGINATION

module.exports = (req, res, next) => {
  //? URL?filter[key1]=value1&filter[key2]=value2
  const filter = req.query?.filter || {};

  //? URL?search[key1]=value1
  const search = req.query?.search || {};
  for (let key in search) search[key] = { $regex: search[key], $options: "i" };

  //? URL?sort[key1]=asc&sort[key2]=desc
  const sort = req.query?.sort || {};

  //? URL?page=3&limit=10
  let limit = Number(req.query?.limit);
  limit = limit > 0 ? limit : Number(process.env.PAGE_SIZE || 100);

  let page = Number(req.query?.page);
  page = page > 0 ? page - 1 : 0;

  let skip = Number(req.query?.skip);
  skip = skip > 0 ? skip : page * limit;

  //* List:
  res.getModelList = async (Model, customFilter = {}, populate = null) => {
    return await Model.find({ ...filter, ...search, ...customFilter })
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .populate(populate);
  };

  //* Details:
  res.getModelListDetails = async (Model, customFilter = {}) => {
    const totalRecords = await Model.countDocuments({
      ...filter,
      ...search,
      ...customFilter,
    });

    let details = {
      filter,
      search,
      sort,
      skip,
      limit,
      page,
      pages: {
        previous: page > 0 ? page : false,
        current: page + 1,
        next: page + 2,
        total: Math.ceil(totalRecords / limit),
      },
      totalRecords,
    };
    details.pages.next =
      details.pages.next > details.pages.total ? false : details.pages.next;
    if (details.totalRecords <= limit) details.pages = false;
    return details;
  };

  next();
};
