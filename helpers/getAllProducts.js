import { getProductsQuery } from "../api/queries/getProductsQuery.js";
import admin from "../shopify.js";

async function fetchAllProducts() {
  let hasNextPage = true;
  let afterCursor = null;
  let allProducts = [];

  while (hasNextPage) {
    const variables = afterCursor ? { after: afterCursor } : {};

    const response = await admin.request(getProductsQuery,{
      variables
    });

    const products = response.data.products.nodes;

    allProducts = allProducts.concat(products.map(product => product.variants.nodes).flat());

    hasNextPage = response.data.products.pageInfo.hasNextPage;
    afterCursor = response.data.products.pageInfo.endCursor;
  }

  return allProducts;
}

export default fetchAllProducts;
