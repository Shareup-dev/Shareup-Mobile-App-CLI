import React from 'react';
// import {ImageStyle, StyleSheet} from 'react-native'; // Unused - removed
// import FastImage, {FastImageProps} from 'react-native-fast-image'; // FastImageProps unused
import FastImage from 'react-native-fast-image';
import colors from '../../config/colors';

const BetterImage = props => {
  const {style, minHeight, noBackground, ...rest} = props;
  return (
    <FastImage
      {...rest}
      style={[
        style,
        {backgroundColor: noBackground ? null : colors.lighterGray},
        {minHeight},
      ]}
    />
  );
};

export default BetterImage;
