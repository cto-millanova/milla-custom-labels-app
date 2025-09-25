import admin from "../shopify.js";
import { variantLabelEditMutation } from "../api/mutations/variantLabelEditMutation.js";
import { getProductByHandle } from "../api/queries/getProductByHandle.js";
import fetchAllProducts from "../helpers/getAllProducts.js";
import { getLabelZeroValue } from "../utils/getLabelZeroValue.js";
import { getLabelOneValue } from "../utils/getLabelOneValue.js";
import { getVariantInventories } from "../helpers/getVariantInventories.js";
import { getOrSetCache } from "../utils/cache.js";


export const productUpdated = async (req, reply) => {
  try {
    const productObj = req.body;
    req.log.info({ productId: productObj.id }, 'Received updated product webhook');

    const labelZeroValue = await getLabelZeroValue(productObj.tags.trim().split(','));

    await Promise.all(
      productObj.variants.map(async (variant) => {
        try {
          if(labelZeroValue) {
            await admin.request(variantLabelEditMutation, {
              variables: {
                ownerId: variant.admin_graphql_api_id,
                namespace: 'mm-google-shopping',
                key: 'custom_label_0',
                type: 'single_line_text_field',
                value: labelZeroValue || '',
              },
            });
          }

          const labelOneValue = await getLabelOneValue(variant.price);

          await admin.request(variantLabelEditMutation, {
            variables: {
              ownerId: variant.admin_graphql_api_id,
              namespace: 'mm-google-shopping',
              key: 'custom_label_1',
              type: 'single_line_text_field',
              value: labelOneValue || ''
            },
          });

        } catch (err) {
          console.error('Request failed:', err);
        }
      })
    );
  } catch (error) {
    console.log(error)
  }

}


export const getProducts = async (req, reply) => {
  try {
    const data = await fetchAllProducts();
    req.log.info(`Fetched ${data.length} products`);
    reply
      .header('Content-Type', 'application/json')
      .status(200)
      .send(data);
  } catch (error) {
    req.log.error(error, 'Failed to fetch products');
    reply.status(500).send({ error: 'Failed to fetch products' });
  }
};

export const getProductInventory = async (req, reply) => {
  //handle - boudoir-misty-rose-silk-slip-dress
  const cacheKey = `inventory:product:${req.query.handle}`;
  try {
    const variantInventories = await getOrSetCache(
      cacheKey,
      300,
      async () => {
        const response = await admin.request(getProductByHandle, {
          variables: { handle: req.query.handle }
        });
    
        const product = response?.data?.productByHandle;
        if (!product) {
          req.log.warn(`No product found for handle: ${req.query.handle}`);
          return reply.status(404).send({ error: 'Product not found' });
        }
    
        const inventories = getVariantInventories(product.variants.nodes);
        if(!inventories) {
          req.log.warn(`No availalbe variant inventory found for handle: ${req.query.handle}`);
          return reply.status(404).send({ error: 'No availalbe variant inventory' });
        }

        return inventories;
      }
    )

    req.log.info(`Received inventory for ${req.query.handle}`);

    return reply
      .header('Content-Type', 'application/json')
      .status(200)
      .send(variantInventories);
  } catch (error) {
    req.log.error(error, 'Failed to fetch product inventory');
    return reply.status(500).send({ error: 'Failed to fetch product inventory' });
  }
};
