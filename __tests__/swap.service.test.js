jest.mock('../app/services/authAxios', () => {
  const fn = jest.fn(() => Promise.resolve({ data: {} }));
  fn.get = jest.fn(() => Promise.resolve({ data: [] }));
  fn.post = jest.fn(() => Promise.resolve({ data: {} }));
  fn.put = jest.fn(() => Promise.resolve({ data: {} }));
  fn.delete = jest.fn(() => Promise.resolve({ data: {} }));
  return fn;
});

const authAxios = require('../app/services/authAxios');
const swapService = require('../app/services/swap.service').default;

describe('SwapService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('getAllSwap calls AuthAxios.get with swaps', async () => {
    await swapService.getAllSwap();
    expect(authAxios.get).toHaveBeenCalledWith('swaps');
  });

  test('acceptSwap calls AuthAxios with correct options', async () => {
    const sid = 's1';
    const uid = 'u1';
    const data = { latitude: 1, longitude: 2 };

    await swapService.acceptSwap(sid, uid, data);

    expect(authAxios).toHaveBeenCalledWith(
      expect.objectContaining({ url: `swaps/accept/${sid}/${uid}`, method: 'put' })
    );
  });
});
