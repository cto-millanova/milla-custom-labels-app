import { getShopMetafield } from "../api/queries/getShopMetafield.js";
import admin from "../shopify.js";

export const getLabelZeroValue = async (tags) => {
  try {
    const { data, errors } = await admin.request(getShopMetafield, {
      variables: {
        namespace: "custom",
        key: "custom_labels_0"
      }
    })
    const labelsZero = JSON.parse(data.shop.metafield.value) || [];
    for (const tag of tags ) {
      for (const label of labelsZero) {
        const [key, value] = Object.entries(label)[0];
        if (tag.trim() === key) {
          return value;
        }
      }
    }

    return null;

  } catch (error) {
    console.error(error)
  }
}