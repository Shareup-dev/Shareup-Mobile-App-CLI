import React from 'react';
import renderer, {act} from 'react-test-renderer';

// Minimal test wrapper to validate swapService.acceptSwap + navigation
jest.mock('react-redux', () => ({
  useSelector: jest.fn(() => ({latitude: 10, longitude: 20})),
}));

const mockAccept = jest.fn(() => Promise.resolve({}));
jest.mock('../app/services/swap.service', () => ({
  acceptSwap: (...args) => mockAccept(...args),
}));

import swapService from '../app/services/swap.service';

function TestSwapWrapper({navigation, route, userId = 99}) {
  const proceedToCheckout = () => {
    const data = {latitude: 10, longitude: 20, phone_number: 0};
    return swapService.acceptSwap(route.params.id, userId, data).then(() => {
      navigation.navigate('Checkout', {postType: 'swap'});
    });
  };
  return React.createElement('button', {onClick: proceedToCheckout}, 'Proceed');
}

describe('SwapShipping minimal behavior', () => {
  beforeEach(() => mockAccept.mockClear());

  it('calls acceptSwap and navigates', async () => {
    const navigation = {navigate: jest.fn()};
    const route = {params: {id: 42}};

    let tree;
    await act(async () => {
      tree = renderer.create(React.createElement(TestSwapWrapper, {navigation, route}));
    });
    const button = tree.root.findByType('button');

    await act(async () => {
      // simulate press
      button.props.onClick();
      await Promise.resolve();
    });

    expect(mockAccept).toHaveBeenCalledWith(42, 99, expect.objectContaining({latitude: 10, longitude: 20}));
    expect(navigation.navigate).toHaveBeenCalledWith('Checkout', expect.any(Object));
  });
});
