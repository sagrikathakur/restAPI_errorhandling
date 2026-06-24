import pool from "../config/config.js";

// create //

export const createMyProducts = async (data) => {
  const { name, price, instock } = data;
  const result = await pool.query(
    `INSERT INTO products
    (name , price , instock)
    VALUES($1 , $2 , $3)
    RETURNING*
    `,
    [name, price, instock]
  )
  return result.rows[0];
}
// get all data//
export const getAllProducts = async () => {
  const result = await pool.query(
    `SELECT*FROM products`
  )
  return result.rows[0]
}
//get element by id//
export const getByIdProducts = async (id) => {
  const result = await pool.query(
    `SELECT*FROM products WHERE id=$1`,
    [id]
  )
  return result.rows[0]
}
