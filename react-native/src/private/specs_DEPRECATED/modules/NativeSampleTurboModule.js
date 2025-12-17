/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow
 * @format
 */


import * as TurboModuleRegistry from '../../../../Libraries/TurboModule/TurboModuleRegistry';

export enum EnumInt {
  A = 23,
  B = 42,
}

export interface Spec extends TurboModule {
  +onPress;
  +onClick;
  +onChange;
  +onSubmit;
  // Exported methods.
  +getConstants: () => {
    const1,
    const2,
    const3,
  };
  +voidFunc: () => void;
  +getBool: (arg) => boolean;
  +getEnum?: (arg) => EnumInt;
  +getNumber: (arg) => number;
  +getString: (arg) => string;
  +getArray: (arg) => Array<any>;
  +getObject: (arg) => Object;
  +getUnsafeObject: (arg) => UnsafeObject;
  +getRootTag: (arg) => RootTag;
  +getValue: (x, y, z) => Object;
  +getValueWithCallback: (callback: (value) => void) => void;
  +getValueWithPromise: (error) => Promise<string>;
  +voidFuncThrows?: () => void;
  +getObjectThrows?: (arg) => Object;
  +promiseThrows?: () => Promise<void>;
  +voidFuncAssert?: () => void;
  +getObjectAssert?: (arg) => Object;
  +promiseAssert?: () => Promise<void>;

  // Android-only
  +getImageUrl?: () => Promise<string | null>;
}

export default (TurboModuleRegistry.getEnforcing<Spec>(
  'SampleTurboModule',
));
