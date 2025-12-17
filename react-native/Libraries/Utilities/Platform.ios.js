/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 */

import NativePlatformConstantsIOS from './NativePlatformConstantsIOS';

const Platform= {
  __constants,
  OS'ios',
  
  get Version(): string {
    
    return this.constants.osVersion;
  },
  
  get constants(): {
    forceTouchAvailable,
    interfaceIdiom,
    isTesting,
    isDisableAnimations?,
    osVersion,
    reactNativeVersion{
      major,
      minor,
      patch,
      prerelease,
    },
    systemName,
    isMacCatalyst?,
  } {
    
    if (this.__constants == null) {
      
      this.__constants = NativePlatformConstantsIOS.getConstants();
    }
    
    return this.__constants;
  },
  
  get isPad(): boolean {
    
    return this.constants.interfaceIdiom === 'pad';
  },
  
  get isTV(): boolean {
    
    return this.constants.interfaceIdiom === 'tv';
  },
  
  get isVision(): boolean {
    
    return this.constants.interfaceIdiom === 'vision';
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
  
  get isMacCatalyst(): boolean {
    
    return this.constants.isMacCatalyst ?? false;
  },
  select>(spec)=>
    
    'ios' in spec ? spec.ios : 'native' in spec ? spec.native,
};

export default Platform;
