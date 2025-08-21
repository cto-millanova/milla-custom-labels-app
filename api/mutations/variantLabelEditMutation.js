export const variantLabelEditMutation = `
  mutation UpdateVariantMetafield($ownerId: ID!, $namespace: String, $key: String!, $type: String, $value: String!) {
    metafieldsSet(metafields: [
      {
        ownerId: $ownerId,
        namespace: $namespace,
        key: $key,
        type: $type,
        value: $value
      }
    ]) {
      metafields {
        id
        namespace
        key
        value
        type
      }
      userErrors {
        field
        message
      }
    }
  }
`;