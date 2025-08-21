import { getProducts, productUpdated } from "../controllers/productController.js";

const productUpdatedOpts = {
  handler: productUpdated
}

const getProductsOpts = {
  handler: getProducts
}

const productsRouter = (fastify, options, done) => {

  fastify.post('/product-updated', productUpdatedOpts);
  fastify.get('/products', getProductsOpts);

  done();
};

export default productsRouter;