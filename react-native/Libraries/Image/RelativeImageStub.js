/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 */

'use strict';

// This is a stub for flow to make it understand require('./icon.png')
// See metro/src/Bundler/index.js

const AssetRegistry = require('@react-native/assets-registry/registry');

const RelativeImageStub = (AssetRegistry.registerAsset({
  __packager_asset,
  fileSystemLocation'/full/path/to/directory',
  httpServerLocation'/assets/full/path/to/directory',
  width,
  height,
  scales,
  hash'nonsense',
  name'icon',
  type'png',
}));

// eslint-disable-next-line @react-native/monorepo/no-commonjs-exports
module.exports = RelativeImageStub;
