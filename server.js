import express from "express";
import dotenv from "dotenv";
dotenv.config()
import productRoutes from "./routes/productRoutes.js"
import { errorHandler } from "./middleware/errorHandler.js"

// express instance//
const myServer = express();
// port//
const port = process.env.PORT;
// Middleware//
myServer.use(express.json());
// route//

myServer.get("/", (req, res) => {
  res.send("error handling server")
})
// use the routes//
myServer.use("/api/products", productRoutes);

// error handling//
myServer.use(errorHandler);

myServer.listen(port, () => {
  console.log(`server is running on http://localhost:${port}`);
})

