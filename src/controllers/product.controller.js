const { Product } = require("../models/product");

const createNewProduct = async (req, res, next) => {
  try {
    const { body } = req;
    const product = await Product.create(body);
    if (product) {
      res
        .status(201)
        .json({ message: "Product created succesfull", data: product });
    } else {
      res.status(400).json({ message: "something went wrong" });
    }
  } catch (err) {
    next(err);
  }
};

const getAllProducts = async (req, res, next) => {

  const page = req.query.page || 1;
  const limit = req.query.limit || 10;
  const skip = (page - 1) * limit;

  const {search, sortBy, sortDirection}= req.query

  const direction =  sortDirection ==="ASC" ? 1: -1

  const regex = new RegExp(search, 'i');

  try {
    const products = await Product.find({
        $and: [
          {
            $or: [
              { name: { $regex: regex } },
              { category: { $regex: regex } }
            ]
          },
        ]
      })
      .sort({ [sortBy]:  direction})
      .skip(skip)
      .limit(limit);

    const total = await Product.countDocuments();
    const totalPages = Math.ceil(total / limit);

    res
      .status(200)
      .json({
        message: "Products fetched succesfully",
        data: products,
        currentPage: page,
        totalEntries: total,
        totalPages
      });
  } catch (err) {
    next(err);
  }
};
module.exports = { createNewProduct, getAllProducts };
