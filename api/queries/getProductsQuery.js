export const getProductsQuery = `
  query GetProducts($after: String) {
    products(first: 250, after: $after) {
      nodes {
        variants(first: 250) {
          nodes {
            id
            title
            price
            product {
              id
            }
            metafield(namespace: "mm-google-shopping", key: "custom_label_1") {
              id
              namespace
              key
              value
              type
            }
          }
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
}
`