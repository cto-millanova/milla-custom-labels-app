import {createAdminApiClient} from '@shopify/admin-api-client';
import dotenv from 'dotenv';

dotenv.config();

const admin = createAdminApiClient({
  storeDomain: process.env.SHOPIFY_STORE_URL,
  accessToken: process.env.SHOPIFY_ADMIN_TOKEN,
  apiVersion: '2025-07'
});

export default admin;