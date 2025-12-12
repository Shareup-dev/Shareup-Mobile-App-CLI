import React from 'react';
import {Text} from 'react-native';

const Header = ({
  children,
  style,
  size = 18,
  color = '#333',
  ...rest
}) => {
  return (
    <Text
      {...rest}
      style={[
        style,
        {
          fontSize: size,
          color: color,
          fontWeight: '800',
          textTransform: 'capitalize',
        },
      ]}>
      {children}
    </Text>
  );
};

export default React.memo(Header);
