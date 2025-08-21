import { getShopMetafield } from "../api/queries/getShopMetafield.js";
import admin from "../shopify.js";

// const labels = [
//   {
//     '0-400': [0, 400]
//   },
//   {
//     '401-800': [401, 800]
//   },
//   {
//     '801-1600': [801, 1600]
//   }
// ];

export const getLabelOneValue = async (price) => {

  try {
    const { data, errors } = await admin.request(getShopMetafield, {
      variables: {
        namespace: "custom",
        key: "custom_labels_1"
      }
    })
    const labelsOne = JSON.parse(data.shop.metafield.value) || [];

    const labelObj = labelsOne.find(label => {
      const [labelKey] = Object.keys(label);
      const [min, max] = label[labelKey];
      return price >= min && price <= max;
    });

    return labelObj ? Object.keys(labelObj)[0] : null;
  } catch (error) {
    console.error(error)
  }

};