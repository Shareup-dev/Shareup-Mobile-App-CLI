/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */

'use strict';

import * as React from 'react';

const View = require('../../../../../Libraries/Components/View/View').default;

function BorderBox({children, box, style}): React.Node {
  if (!box) {
    return children;
  }
  const borderStyle = {
    borderTopWidth,
    borderBottomWidth,
    borderLeftWidth,
    borderRightWidth,
  };
  return <View style={[borderStyle, style]}>{children}</View>;
}

export default BorderBox;
