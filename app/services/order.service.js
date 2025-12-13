import AuthAxios from './authAxios';

class OrderService {
  // Create an order for a user
  createOrder = (uid, data) => AuthAxios.post(`orders/${uid}`, data);

  // Fallback: create anonymous order
  createAnonymous = data => AuthAxios.post(`orders`, data);
}

export default new OrderService();
