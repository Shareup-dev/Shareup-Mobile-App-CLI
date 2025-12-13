jest.mock('../app/services/authAxios', () => {
  const fn = jest.fn(() => Promise.resolve({ data: {} }));
  fn.get = jest.fn(() => Promise.resolve({ data: [] }));
  fn.post = jest.fn(() => Promise.resolve({ data: { orderId: 'o1' } }));
  fn.put = jest.fn(() => Promise.resolve({ data: {} }));
  fn.delete = jest.fn(() => Promise.resolve({ data: {} }));
  return fn;
});

const authAxios = require('../app/services/authAxios');
const orderService = require('../app/services/order.service').default;

describe('OrderService', () => {
  beforeEach(() => jest.clearAllMocks());

  test('createOrder calls AuthAxios.post with orders/:uid', async () => {
    await orderService.createOrder('u1', { foo: 'bar' });
    expect(authAxios.post).toHaveBeenCalledWith('orders/u1', { foo: 'bar' });
  });

  test('createAnonymous calls AuthAxios.post with orders', async () => {
    await orderService.createAnonymous({ foo: 'bar' });
    expect(authAxios.post).toHaveBeenCalledWith('orders', { foo: 'bar' });
  });
});
