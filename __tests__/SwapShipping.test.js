import React from 'react';
import renderer, { act } from 'react-test-renderer';
import swapService from '../app/services/swap.service';
import routes from '../app/navigation/routes';

// Mock common app UI modules to avoid deep native dependencies
jest.mock('../app/components/buttons/Button', () => (props) => {
  const React = require('react');
  return React.createElement('Button', props, props.title);
});
jest.mock('../app/components/headers', () => ({
  Header: (props) => {
    const React = require('react');
    return React.createElement('Header', props, props.children);
  },
  HeaderCloseIcon: (props) => {
    const React = require('react');
    return React.createElement('HeaderCloseIcon', props, null);
  },
  HeaderTitle: (props) => {
    const React = require('react');
    return React.createElement('HeaderTitle', props, props.children);
  },
}));
jest.mock('../app/components/Screen', () => (props) => {
  const React = require('react');
  return React.createElement('Screen', props, props.children);
});

// Now import the component under test
import SwapShipping from '../app/screens/SwapShipping';

// Mock vector icons to avoid native module errors in Jest
jest.mock('react-native-vector-icons/MaterialCommunityIcons', () => 'Icon');
jest.mock('react-native-vector-icons/AntDesign', () => 'Icon');
jest.mock('react-native-vector-icons/Entypo', () => 'Icon');
jest.mock('react-native-vector-icons/EvilIcons', () => 'Icon');
// Mock our app Icon wrapper to avoid importing native vector modules
jest.mock('../app/components/Icon', () => 'Icon');

jest.mock('../app/services/swap.service');
jest.mock('react-redux', () => ({
  useSelector: jest.fn(() => ({ latitude: 25.3, longitude: 51.5 })),
}));
// Provide a simple context object for authContext (use require inside factory to avoid scope)
jest.mock('../app/Contexts/authContext', () => {
  const React = require('react');
  return { __esModule: true, default: React.createContext({ userState: { userData: { id: 'test-user' } } }) };
});

describe('SwapShipping', () => {
  beforeEach(() => {
    swapService.acceptSwap.mockReset();
  });

  it('calls acceptSwap and navigates to CHECKOUT', async () => {
    swapService.acceptSwap.mockResolvedValue({ data: {} });
    const navigation = { navigate: jest.fn(), goBack: jest.fn() };
    const route = { params: { id: 'swap-1' } };

    let tree;
    await act(async () => {
      tree = renderer.create(<SwapShipping navigation={navigation} route={route} />);
    });

    const root = tree.root;
    const button = root.findAllByProps({ title: 'Proceed to Pay' })[0];
    await act(async () => {
      await button.props.onPress();
    });

    expect(swapService.acceptSwap).toHaveBeenCalledWith('swap-1', 'test-user', expect.any(Object));
    expect(navigation.navigate).toHaveBeenCalledWith(routes.CHECKOUT, expect.objectContaining({ postType: expect.any(Number) }));
  });
});
