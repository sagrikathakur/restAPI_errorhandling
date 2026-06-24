import {
  createMyProducts,
  getAllProducts,
  getByIdProducts
} from '../models/funkyProductModel.js';

// post//
export const create = async (req, res, next) => {
  try {
    const productOne = await createMyProducts(req.body);
    res.status(201).json(productOne)
  }
  catch (err) {
    next(err);
  }
}
// get all products//

export const getAll = async (req, res, next) => {
  try {
    const allProduct = await getAllProducts();
    res.status(200).json(allProduct)
  } catch (err) {
    next(err);
  }
}
//get element by id//
export const getById = async (req, res, next) => {
  try {
    const productOne = await getByIdProducts(req.params.id);
    res.status(200).json(productOne)
  } catch (err) {
    next(err);
  }
}