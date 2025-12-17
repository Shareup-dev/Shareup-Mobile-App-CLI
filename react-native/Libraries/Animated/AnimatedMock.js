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






import {AnimatedEvent, attachNativeEventImpl} from './AnimatedEvent';
import AnimatedImplementation from './AnimatedImplementation';
import createAnimatedComponent from './createAnimatedComponent';
import AnimatedColor from './nodes/AnimatedColor';
import AnimatedInterpolation from './nodes/AnimatedInterpolation';
import AnimatedNode from './nodes/AnimatedNode';
import AnimatedValue from './nodes/AnimatedValue';
import AnimatedValueXY from './nodes/AnimatedValueXY';

/**
 * Animations are a source of flakiness in snapshot testing. This mock replaces
 * animation functions from AnimatedImplementation with empty animations for
 * predictability in tests. When possible the animation will run immediately
 * to the final state.
 */

// Prevent any callback invocation from recursively triggering another
// callback, which may trigger another animation
let inAnimationCallback = false;
function mockAnimationStart(
  start(callback?) => void,
): (callback?) => void {
  return callback => {
    const guardedCallback =
      callback == null
        ? callback
        : (...args) => {
            if (inAnimationCallback) {
              console.warn(
                'Ignoring recursive animation callback when running mock animations',
              );
              return;
            }
            inAnimationCallback = true;
            try {
              callback(...args);
            } finally {
              inAnimationCallback = false;
            }
          };
    start(guardedCallback);
  };
}

const emptyAnimation = {
  start: () => {},
  stop() => {},
  reset() => {},
  _startNativeLoop() => {},
  _isUsingNativeDriver() => {
    return false;
  },
};

const mockCompositeAnimation = (
  animations)=> ({
  ...emptyAnimation,
  start((callback?)=> {
    animations.forEach(animation => animation.start());
    callback?.({finished: true});
  }),
});

const spring = function (
  value,
  config): CompositeAnimation {
  const anyValue= value;
  return {
    ...emptyAnimation,
    start((callback?)=> {
      anyValue.setValue(config.toValue);
      callback?.({finished: true});
    }),
  };
};

const timing = function (
  value,
  config): CompositeAnimation {
  const anyValue= value;
  return {
    ...emptyAnimation,
    start((callback?)=> {
      anyValue.setValue(config.toValue);
      callback?.({finished: true});
    }),
  };
};

const decay = function (
  value,
  config): CompositeAnimation {
  return emptyAnimation;
};

const sequence = function (
  animations): CompositeAnimation {
  return mockCompositeAnimation(animations);
};

const parallel = function (
  animations,
  config?): CompositeAnimation {
  return mockCompositeAnimation(animations);
};

const delay = function (time): CompositeAnimation {
  return emptyAnimation;
};

const stagger = function (
  time,
  animations): CompositeAnimation {
  return mockCompositeAnimation(animations);
};

const loop = function (
  animation,
  
  {iterations = -1}= {},
): CompositeAnimation {
  return emptyAnimation;
};

export default {
  Value,
  ValueXY,
  Color,
  Interpolation,
  Node,
  add,
  subtract,
  divide,
  multiply,
  modulo,
  diffClamp,
  event,
  attachNativeEvent,
  forkEvent,
  unforkEvent,
  Event,
};
