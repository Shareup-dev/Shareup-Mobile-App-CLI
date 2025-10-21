import React from 'react';
import {ColorValue, Text, TextStyle} from 'react-native';

const Title = ({
  children,
  style,
  size = 16,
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
          fontWeight: '700',
          textTransform: 'capitalize',
        },
      ]}>
      {children}
    </Text>
  );
};

export default React.memo(Title);
