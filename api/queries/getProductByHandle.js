export const getProductByHandle = `
  query GetProductByHandle($handle: String!) {
    productByHandle(handle: $handle) {
      id
      title
      variants(first: 250) {
        nodes {
          id
          title
          metafield(namespace: "custom", key: "variant_delivery_terms") {
            id
            namespace
            key
            value
            type
          }
          inventoryItem {
            id
            inventoryLevels(first: 10) {
              nodes {
                id
                location {
                  id
                  name
                }
                quantities(names: ["available"]) {
                  name
                  quantity
                }
              }
            }
          }
        }
      }
    }
  }
`