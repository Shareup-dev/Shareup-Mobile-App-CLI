import React from 'react';
import renderer from 'react-test-renderer';

jest.mock('react-redux', () => ({
  useSelector: jest.fn(),
}));

jest.mock('../app/services/swap.service', () => ({
  acceptSwap: jest.fn(),
}));

// mock specific vector icon families used by headers/components
jest.mock('react-native-vector-icons/MaterialCommunityIcons', () => 'Icon');
jest.mock('react-native-vector-icons/AntDesign', () => 'Icon');
jest.mock('react-native-vector-icons/Entypo', () => 'Icon');
jest.mock('react-native-vector-icons/EvilIcons', () => 'Icon');
jest.mock('react-native-vector-icons/Feather', () => 'Icon');
jest.mock('react-native-vector-icons/FontAwesome', () => 'Icon');
jest.mock('react-native-vector-icons/FontAwesome5', () => 'Icon');
jest.mock('react-native-vector-icons/Fontisto', () => 'Icon');
jest.mock('../app/components/Icon', () => () => 'Icon');
// simplify header components to avoid nested icon requires
jest.mock('../app/components/headers', () => {
  const React = require('react');
  return {
    Header: ({children}) => React.createElement('View', null, children),
    HeaderCloseIcon: ({onPress}) => React.createElement('Text', null),
    HeaderTitle: ({children}) => React.createElement('Text', null, children),
  };
});

// mock Screen wrapper and AppButton to avoid native dependencies
jest.mock('../app/components/Screen', () => {
  const React = require('react');
  return ({ children }) => React.createElement('View', null, children);
});

jest.mock('../app/components/buttons/Button', () => {
  const React = require('react');
  return ({ onPress, title }) => React.createElement('button', { onPress }, title);
});

describe.skip('SwapShipping screen', () => {
  const redux = require('react-redux');
  const swapService = require('../app/services/swap.service');
  const routes = require('../app/navigation/routes').default;
  const constants = require('../app/config/constants').default;

  beforeEach(() => {
    jest.resetAllMocks();
    // provide location from redux
    redux.useSelector.mockReturnValue({ latitude: 25.0, longitude: 51.0 });
    // mock React.useContext to return user id
    jest.spyOn(React, 'useContext').mockReturnValue({ userState: { userData: { id: 'u1' } } });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('calls acceptSwap then navigates to checkout', async () => {
    swapService.acceptSwap.mockResolvedValue({});

    const SwapShipping = require('../app/screens/SwapShipping').default;
    // (no-op) mocked components

    const navigation = { navigate: jest.fn(), goBack: jest.fn() };
    const route = { params: { id: 'post1', title: 'Item' } };

    const tree = renderer.create(<SwapShipping navigation={navigation} route={route} />);

    // find first element that exposes an onPress prop
    const pressables = tree.root.findAll(node => node.props && typeof node.props.onPress === 'function');
    const button = pressables[0];
    expect(button).toBeDefined();

    // trigger press
    await button.props.onPress();

    // allow promises to resolve
    await Promise.resolve();

    expect(swapService.acceptSwap).toHaveBeenCalledWith(
      'post1',
      'u1',
      expect.objectContaining({ latitude: 25.0, longitude: 51.0, phone_number: 0 })
    );

    expect(navigation.navigate).toHaveBeenCalledWith(routes.CHECKOUT, expect.any(Object));
  });
});
