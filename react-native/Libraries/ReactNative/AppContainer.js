/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow
 * @format
 */


import * as React from 'react';

const AppContainer = (...Props) = __DEV__
  ? require('./AppContainer-dev').default
  : require('./AppContainer-prod').default;

export default AppContainer;
