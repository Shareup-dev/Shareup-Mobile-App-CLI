/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */




import StyleSheet from '../../../../Libraries/StyleSheet/StyleSheet';
import * as ReactNativeFeatureFlags from '../../featureflags/ReactNativeFeatureFlags';
import VirtualViewExperimentalNativeComponent from './VirtualViewExperimentalNativeComponent';
import VirtualViewNativeComponent from './VirtualViewNativeComponent';
import nullthrows from 'nullthrows';
import * as React from 'react';

import {startTransition, unstable_Activity, useState} from 'react';

// @see VirtualViewNativeComponent
export enum VirtualViewMode {
  Visible = 0,
  Prerender = 1,
  Hidden = 2,
}

// @see VirtualViewNativeComponent
export enum VirtualViewRenderState {
  Unknown = 0,
  Rendered = 1,
  None = 2,
}

const NotHidden = null;

function createVirtualView(
  initialState,
  experimental): VirtualViewComponent {
  const initialHidden = initialState !== NotHidden;

  const NativeComponent = experimental
    ? VirtualViewExperimentalNativeComponent;

  component VirtualView(
    children?,
    nativeID?,
    ref?,
    style?,
    onModeChange?: (event) => void,
    removeClippedSubviews?) {
    const [state, setState] = useState<State>(initialState);
    if (__DEV__) {
      _logs.states?.push(state);
    }
    const isHidden = state !== NotHidden;

    const handleModeChange = (
      event) => {
      const mode = nullthrows(VirtualViewMode.cast(event.nativeEvent.mode));
      const emitModeChange =
        onModeChange == null
          ? null
          : onModeChange.bind(null, {
              mode,
              
              target,
              targetRect,
              thresholdRect,
            });

      match (mode) {
        VirtualViewMode.Visible => {
          setState(NotHidden);
          emitModeChange?.();
        }
        VirtualViewMode.Prerender => {
          startTransition(() => {
            setState(NotHidden);
            emitModeChange?.();
          });
        }
        VirtualViewMode.Hidden => {
          const {height} = event.nativeEvent.targetRect;
          startTransition(() => {
            setState(height);
            emitModeChange?.();
          });
        }
      }
    };

    return (
      <NativeComponent
        initialHidden={initialHidden}
        nativeID={nativeID}
        ref={ref}
        removeClippedSubviews={removeClippedSubviews}
        renderState={
          (isHidden
            ? VirtualViewRenderState.None) as number
        }
        style={
          isHidden
            ? StyleSheet.compose(style, {
                height: Math.abs(nullthrows(state)),
              })
            : style
        }
        onModeChange={handleModeChange}>
        {
          match (ReactNativeFeatureFlags.virtualViewActivityBehavior()) {
            'activity-without-mode' =>
              <Activity>{isHidden ? null : children}</Activity>,
            'activity-with-hidden-mode' =>
              <Activity mode={isHidden ? 'hidden' : 'visible'}>
                {children}
              </Activity>,
            'no-activity' | _ => isHidden ? null,
          }
        }
      </NativeComponent>
    );
  }
  return VirtualView;
}

export default createVirtualView(NotHidden, false) ;

export const VirtualViewExperimental = createVirtualView(
  NotHidden,
  true,
) ;

export function createHiddenVirtualView(
  height,
  experimental): VirtualViewComponent {
  return createVirtualView(height);
}

export const _logs: {states?>} = {};
