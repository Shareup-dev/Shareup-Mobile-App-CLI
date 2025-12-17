/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 */

import NativePlatformConstantsAndroid from './NativePlatformConstantsAndroid';

const Platform= {
  __constants,
  OS'android',
  
  get Version(): number {
    
    return this.constants.Version;
  },
  
  get constants(): {
    isTesting,
    isDisableAnimations?,
    reactNativeVersion{
      major,
      minor,
      patch,
      prerelease,
    },
    Version,
    Release,
    Serial,
    Fingerprint,
    Model,
    ServerHost?,
    uiMode,
    Brand,
    Manufacturer,
  } {
    
    if (this.__constants == null) {
      
      this.__constants = NativePlatformConstantsAndroid.getConstants();
    }
    
    return this.__constants;
  },
  
  get isTesting(): boolean {
    if (__DEV__) {
      
      return this.constants.isTesting;
    }
    return false;
  },
  
  get isDisableAnimations(): boolean {
    
    return this.constants.isDisableAnimations ?? this.isTesting;
  },
  
  get isTV(): boolean {
    
    return this.constants.uiMode === 'tv';
  },
  
  get isVision(): boolean {
    return false;
  },
  select>(spec)=>
    'android' in spec
      ? 
        spec.android
      : 'native' in spec
        ? 
          spec.native,
};

export default Platform;
