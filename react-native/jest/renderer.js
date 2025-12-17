/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 */

import nullthrows from 'nullthrows';
import * as React from 'react';
import TestRenderer from 'react-test-renderer';

export async function create(
  Component)> {
  let component;
  await TestRenderer.act(async () => {
    component = TestRenderer.create(Component);
  });
  return nullthrows(component);
}

export async function unmount(testRenderer) {
  await TestRenderer.act(async () => {
    testRenderer.unmount();
  });
}

export async function update(
  testRenderer,
  element) {
  await TestRenderer.act(async () => {
    testRenderer.update(element);
  });
}
