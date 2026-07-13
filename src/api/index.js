export { Auth } from './Auth';
export { usersAPI } from './usersAPI';
export { productsAPI } from './productsAPI';
export { ordersAPI } from './ordersAPI';
export { customersAPI } from './customersAPI';
export { billsAPI } from './billsAPI';
export { analyticsAPI } from './analyticsAPI';
export { exportAPI } from './exportAPI';
export { whiteListAPI } from './whiteListAPI';

export default {
  auth: Auth,
  users: usersAPI,
  products: productsAPI,
  orders: ordersAPI,
  customers: customersAPI,
  bills: billsAPI,
  analytics: analyticsAPI,
  export: exportAPI,
  whiteList: whiteListAPI,
};