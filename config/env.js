// API Configuration
export const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'https://fakestoreapi.com';
export const API_TIMEOUT = parseInt(process.env.REACT_APP_API_TIMEOUT) || 10000;
export const ENABLE_MOCK_DATA = process.env.REACT_APP_ENABLE_MOCK_DATA === 'true';

// App Configuration
export const APP_NAME = process.env.REACT_APP_NAME || 'ShopHub';
export const APP_VERSION = process.env.REACT_APP_VERSION || '1.0.0';
export const DEFAULT_CURRENCY = process.env.REACT_APP_DEFAULT_CURRENCY || 'USD';

// Feature Flags
export const ENABLE_WISHLIST = process.env.REACT_APP_ENABLE_WISHLIST !== 'false';
export const ENABLE_REVIEWS = process.env.REACT_APP_ENABLE_REVIEWS !== 'false';
export const ENABLE_CATEGORY_TABS = process.env.REACT_APP_ENABLE_CATEGORY_TABS !== 'false';
