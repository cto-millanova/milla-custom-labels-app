export const getVariantInventories = (variants) => {
  return variants.map(variant => {
    const availableLevels = variant.inventoryItem.inventoryLevels.nodes.filter(
      level => level.quantities[0].quantity > 0
    )

    if (availableLevels.length > 0) {
      return {
        variantId: parseInt(variant.id.split('/').pop()),
        variantDeliveryTerms: variant.metafield?.value || null,
        availableLevels: availableLevels.map(level => ({
          location: level.location.name,
          quantity: level.quantities[0].quantity
        }))
      }
    }

    return null;
  }).filter(Boolean)
}