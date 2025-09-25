import { getProductInventory, getProducts, productUpdated } from "../controllers/productController.js";

const productUpdatedOpts = {
  handler: productUpdated,
  cors: false,
}

const getProductsOpts = {
  handler: getProducts
}

const getProductInventoryOpts = {
  handler: getProductInventory
}

const productsRouter = (fastify, options, done) => {

  fastify.post('/product-updated', productUpdatedOpts);
  fastify.get('/products', getProductsOpts);
  fastify.get('/product-inventory', getProductInventoryOpts);

  done();
};

export default productsRouter;