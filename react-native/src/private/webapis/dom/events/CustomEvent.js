/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 */

/**
 * This module implements the `CustomEvent` interface from the DOM.
 * See https://dom.spec.whatwg.org/#interface-customevent.
 */

// flowlint unsafe-getters-setters:off

import Event from './Event';

export interface CustomEventInit extends EventInit {
  +detail?;
}

export default class CustomEvent extends Event {
  _detail;

  constructor(type, options?) {
    super(type, options);

    this._detail = options?.detail;
  }

  get detail(): mixed {
    return this._detail;
  }
}
