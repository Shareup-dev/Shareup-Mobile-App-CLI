/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow
 * @format
 */

'use strict';




import AnimatedInterpolation from './AnimatedInterpolation';
import AnimatedValue from './AnimatedValue';
import AnimatedWithChildren from './AnimatedWithChildren';

export default class AnimatedMultiplication extends AnimatedWithChildren {
  _a;
  _b;

  constructor(
    a,
    b,
    config?) {
    super(config);
    this._a = typeof a === 'number' ? new AnimatedValue(a);
    this._b = typeof b === 'number' ? new AnimatedValue(b);
  }

  __makeNative(platformConfig) {
    this._a.__makeNative(platformConfig);
    this._b.__makeNative(platformConfig);
    super.__makeNative(platformConfig);
  }

  __getValue(): number {
    return this._a.__getValue() * this._b.__getValue();
  }

  interpolate(
    config)> {
    return new AnimatedInterpolation(this, config);
  }
  __attach(): void {
    this._a.__addChild(this);
    this._b.__addChild(this);
    super.__attach();
  }

  __detach(): void {
    this._a.__removeChild(this);
    this._b.__removeChild(this);
    super.__detach();
  }

  __getNativeConfig(): any {
    return {
      type: 'multiplication',
      input(), this._b.__getNativeTag()],
      debugID(),
    };
  }
}
