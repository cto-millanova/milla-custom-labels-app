# FastifyJS App: Custom labels app for Google Merchant Center

This FastifyJS application serves as a webhook. It analyzes Shopify product updates and automatically changing product label metafields if they meet specific criteria.

## 🚀 Webhook flow

1. Porduct Updated: The webhook is triggered when a new product is updated in Shopify.
2. Checks whether product price or tags were changed.
3. Receives custom label variants from shop metafields called `custom.custom_labels_1` and `custom.custom_labels_0`.
4. Сheck which of the labels matches with product changes and updates the product label metafields calles `mm-google-shopping.custom_label_0` and `mm-google-shopping.custom_label_1`.


## 🛠️ Setup

### 1. Clone the repository
```bash
git clone git@github.com:cto-millanova/milla-custom-labels-app.git

cd milla-custom-labels-app
```

### 2. Install dependencies
```bash
npm install
```

### 3. Add environment variables
Create a `.env` file:

```env
SHOPIFY_STOREFRONT_API_TOKEN=your_token_here
SHOPIFY_STORE_URL=your-store.myshopify.com
SHOPIFY_STORE_DOMAIN=your-store-domain.com
PORT=your_port
```

> Note: `SHOPIFY_STORE_URL` and `SHOPIFY_STORE_URL` should not have a trailing slash.

### 4. Start the server
```bash
npm run dev
```

## 🧪 Testing the Webhook
Go to your store Settings -> Notifications -> Webhooks -> Create Webhook -> event: Product Update

Paste it into URL:
```js
https://milla.app/api/product-updated
```

---

## 📌 Notes
- Make sure your Shopify Admin API token has access to the correct resources(read_products, write_products).
- Keep your `.env` file private and never commit it to source control.
