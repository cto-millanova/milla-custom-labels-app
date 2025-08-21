export const getShopMetafield = `
  query getShopMetafield($namespace: String!, $key: String!) {
    shop {
      id
      name
      metafield(namespace: $namespace, key: $key) {
        id
        namespace
        key
        type
        value
      }
    }
  }
`;