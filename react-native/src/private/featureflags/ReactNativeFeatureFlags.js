/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @generated SignedSource<<5ba27aa5af4c69dedd733ca5ccb09fe3>>
 * @flow strict
 * @noformat
 */

/**
 * IMPORTANT: Do NOT modify this file directly.
 *
 * To change the definition of the flags, edit
 *   packages/react-native/scripts/featureflags/ReactNativeFeatureFlags.config.js.
 *
 * To regenerate this code, run the following script from the repo root:
 *   yarn featureflags --update
 */

import {
  type Getter,
  type OverridesFor,
  createJavaScriptFlagGetter,
  createNativeFlagGetter,
  setOverrides,
} from './ReactNativeFeatureFlagsBase';

/**
 * JS-only flag for testing. Do NOT modify.
 */
export const jsOnlyTestFlag= createJavaScriptFlagGetter('jsOnlyTestFlag', false);

/**
 * Enables an experimental flush-queue debouncing in Animated.js.
 */
export const animatedShouldDebounceQueueFlush= createJavaScriptFlagGetter('animatedShouldDebounceQueueFlush', false);

/**
 * Enables an experimental mega-operation for Animated.js that replaces many calls to native with a single call into native, to reduce JSI/JNI traffic.
 */
export const animatedShouldUseSingleOp= createJavaScriptFlagGetter('animatedShouldUseSingleOp', false);

/**
 * Use the deferred cell render update mechanism for focus change in FlatList.
 */
export const deferFlatListFocusChangeRenderUpdate= createJavaScriptFlagGetter('deferFlatListFocusChangeRenderUpdate', false);

/**
 * Disable prop maintainVisibleContentPosition in ScrollView
 */
export const disableMaintainVisibleContentPosition= createJavaScriptFlagGetter('disableMaintainVisibleContentPosition', false);

/**
 * Enables access to the host tree in Fabric using DOM-compatible APIs.
 */
export const enableAccessToHostTreeInFabric= createJavaScriptFlagGetter('enableAccessToHostTreeInFabric', true);

/**
 * Fixing an edge case where the current window size is not properly calculated with fast scrolling. Window size collapsed to 1 element even if windowSize more than the current amount of elements
 */
export const fixVirtualizeListCollapseWindowSize= createJavaScriptFlagGetter('fixVirtualizeListCollapseWindowSize', false);

/**
 * Function used to enable / disabled Layout Animations in React Native.
 */
export const isLayoutAnimationEnabled= createJavaScriptFlagGetter('isLayoutAnimationEnabled', true);

/**
 * Optimize how default props are processed in Image to avoid unnecessary keys.
 */
export const reduceDefaultPropsInImage= createJavaScriptFlagGetter('reduceDefaultPropsInImage', false);

/**
 * Optimize how default props are processed in Text to avoid unnecessary keys.
 */
export const reduceDefaultPropsInText= createJavaScriptFlagGetter('reduceDefaultPropsInText', false);

/**
 * Enables use of AnimatedObject for animating transform values.
 */
export const shouldUseAnimatedObjectForTransform= createJavaScriptFlagGetter('shouldUseAnimatedObjectForTransform', false);

/**
 * removeClippedSubviews prop will be used as the default in FlatList on iOS to match Android
 */
export const shouldUseRemoveClippedSubviewsAsDefaultOnIOS= createJavaScriptFlagGetter('shouldUseRemoveClippedSubviewsAsDefaultOnIOS', false);

/**
 * Enables use of setNativeProps in JS driven animations.
 */
export const shouldUseSetNativePropsInFabric= createJavaScriptFlagGetter('shouldUseSetNativePropsInFabric', true);

/**
 * Changes whether and how `VirtualView` uses `Activity`.
 */
export const virtualViewActivityBehavior= createJavaScriptFlagGetter('virtualViewActivityBehavior', "no-activity");

/**
 * Common flag for testing. Do NOT modify.
 */
export const commonTestFlag= createNativeFlagGetter('commonTestFlag', false);
/**
 * Common flag for testing (without native implementation). Do NOT modify.
 */
export const commonTestFlagWithoutNativeImplementation= createNativeFlagGetter('commonTestFlagWithoutNativeImplementation', false);
/**
 * Enable emitting of InteractionEntry live metrics to the debugger. Requires `enableBridgelessArchitecture`.
 */
export const cdpInteractionMetricsEnabled= createNativeFlagGetter('cdpInteractionMetricsEnabled', false);
/**
 * Use a C++ implementation of Native Animated instead of the platform implementation.
 */
export const cxxNativeAnimatedEnabled= createNativeFlagGetter('cxxNativeAnimatedEnabled', false);
/**
 * Removes JS sync at end of native animation
 */
export const cxxNativeAnimatedRemoveJsSync= createNativeFlagGetter('cxxNativeAnimatedRemoveJsSync', false);
/**
 * Prevents use of Fabric commit in C++ Animated implementation
 */
export const disableFabricCommitInCXXAnimated= createNativeFlagGetter('disableFabricCommitInCXXAnimated', false);
/**
 * Prevent FabricMountingManager from reordering mountItems, which may lead to invalid state on the UI thread
 */
export const disableMountItemReorderingAndroid= createNativeFlagGetter('disableMountItemReorderingAndroid', false);
/**
 * Disable some workarounds for old Android versions in TextLayoutManager logic for retrieving attachment metrics
 */
export const disableOldAndroidAttachmentMetricsWorkarounds= createNativeFlagGetter('disableOldAndroidAttachmentMetricsWorkarounds', true);
/**
 * Turns off the global measurement cache used by TextLayoutManager on Android.
 */
export const disableTextLayoutManagerCacheAndroid= createNativeFlagGetter('disableTextLayoutManagerCacheAndroid', false);
/**
 * When enabled, the accessibilityOrder prop will propagate to native platforms and define the accessibility order.
 */
export const enableAccessibilityOrder= createNativeFlagGetter('enableAccessibilityOrder', false);
/**
 * When enabled, Android will accumulate updates in rawProps to reduce the number of mounting instructions for cascading re-renders.
 */
export const enableAccumulatedUpdatesInRawPropsAndroid= createNativeFlagGetter('enableAccumulatedUpdatesInRawPropsAndroid', false);
/**
 * Enables various optimizations throughout the path of measuring text on Android.
 */
export const enableAndroidTextMeasurementOptimizations= createNativeFlagGetter('enableAndroidTextMeasurementOptimizations', false);
/**
 * Feature flag to enable the new bridgeless architecture. Note: Enabling this will force enable the following flags: `useTurboModules` & `enableFabricRenderer`.
 */
export const enableBridgelessArchitecture= createNativeFlagGetter('enableBridgelessArchitecture', false);
/**
 * Enable prop iterator setter-style construction of Props in C++ (this flag is not used in Java).
 */
export const enableCppPropsIteratorSetter= createNativeFlagGetter('enableCppPropsIteratorSetter', false);
/**
 * This enables the fabric implementation of focus search so that we can focus clipped elements
 */
export const enableCustomFocusSearchOnClippedElementsAndroid= createNativeFlagGetter('enableCustomFocusSearchOnClippedElementsAndroid', true);
/**
 * Enables destructor calls for ShadowTreeRevision in the background to reduce UI thread work.
 */
export const enableDestroyShadowTreeRevisionAsync= createNativeFlagGetter('enableDestroyShadowTreeRevisionAsync', false);
/**
 * When enabled a subset of components will avoid double measurement on Android.
 */
export const enableDoubleMeasurementFixAndroid= createNativeFlagGetter('enableDoubleMeasurementFixAndroid', false);
/**
 * This infra allows native modules to initialize on the main thread, during React Native init.
 */
export const enableEagerMainQueueModulesOnIOS= createNativeFlagGetter('enableEagerMainQueueModulesOnIOS', false);
/**
 * Feature flag to configure eager attachment of the root view/initialisation of the JS code.
 */
export const enableEagerRootViewAttachment= createNativeFlagGetter('enableEagerRootViewAttachment', false);
/**
 * This feature flag enables logs for Fabric.
 */
export const enableFabricLogs= createNativeFlagGetter('enableFabricLogs', false);
/**
 * Enables the use of the Fabric renderer in the whole app.
 */
export const enableFabricRenderer= createNativeFlagGetter('enableFabricRenderer', false);
/**
 * Enables font scale changes updating layout for measurable nodes.
 */
export const enableFontScaleChangesUpdatingLayout= createNativeFlagGetter('enableFontScaleChangesUpdatingLayout', true);
/**
 * Applies base offset for each line of text separately on iOS.
 */
export const enableIOSTextBaselineOffsetPerLine= createNativeFlagGetter('enableIOSTextBaselineOffsetPerLine', false);
/**
 * iOS Views will clip to their padding box vs border box
 */
export const enableIOSViewClipToPaddingBox= createNativeFlagGetter('enableIOSViewClipToPaddingBox', false);
/**
 * When enabled, Android will build and initiate image prefetch requests on ImageShadowNode::layout
 */
export const enableImagePrefetchingAndroid= createNativeFlagGetter('enableImagePrefetchingAndroid', false);
/**
 * Dispatches state updates for content offset changes synchronously on the main thread.
 */
export const enableImmediateUpdateModeForContentOffsetChanges= createNativeFlagGetter('enableImmediateUpdateModeForContentOffsetChanges', false);
/**
 * This is to fix the issue with interop view manager where component descriptor lookup is causing ViewManager to preload.
 */
export const enableInteropViewManagerClassLookUpOptimizationIOS= createNativeFlagGetter('enableInteropViewManagerClassLookUpOptimizationIOS', false);
/**
 * When enabled, LayoutAnimations API will animate state changes on Android.
 */
export const enableLayoutAnimationsOnAndroid= createNativeFlagGetter('enableLayoutAnimationsOnAndroid', false);
/**
 * When enabled, LayoutAnimations API will animate state changes on iOS.
 */
export const enableLayoutAnimationsOnIOS= createNativeFlagGetter('enableLayoutAnimationsOnIOS', true);
/**
 * Make RCTUnsafeExecuteOnMainQueueSync less likely to deadlock, when used in conjuction with sync rendering/events.
 */
export const enableMainQueueCoordinatorOnIOS= createNativeFlagGetter('enableMainQueueCoordinatorOnIOS', false);
/**
 * Enable NSNull conversion when handling module arguments on iOS
 */
export const enableModuleArgumentNSNullConversionIOS= createNativeFlagGetter('enableModuleArgumentNSNullConversionIOS', false);
/**
 * Parse CSS strings using the Fabric CSS parser instead of ViewConfig processing
 */
export const enableNativeCSSParsing= createNativeFlagGetter('enableNativeCSSParsing', false);
/**
 * Enable network event reporting hooks in each native platform through `NetworkReporter`. This flag should be combined with `enableResourceTimingAPI` and `fuseboxNetworkInspectionEnabled` to enable end-to-end reporting behaviour via the Web Performance API and CDP debugging respectively.
 */
export const enableNetworkEventReporting= createNativeFlagGetter('enableNetworkEventReporting', false);
/**
 * Use BackgroundDrawable and BorderDrawable instead of CSSBackgroundDrawable
 */
export const enableNewBackgroundAndBorderDrawables= createNativeFlagGetter('enableNewBackgroundAndBorderDrawables', true);
/**
 * Enables caching text layout artifacts for later reuse
 */
export const enablePreparedTextLayout= createNativeFlagGetter('enablePreparedTextLayout', false);
/**
 * When enabled, Android will receive prop updates based on the differences between the last rendered shadow node and the last committed shadow node.
 */
export const enablePropsUpdateReconciliationAndroid= createNativeFlagGetter('enablePropsUpdateReconciliationAndroid', false);
/**
 * Enables the reporting of network resource timings through `PerformanceObserver`.
 */
export const enableResourceTimingAPI= createNativeFlagGetter('enableResourceTimingAPI', false);
/**
 * Enables View Culling:, it can be reused anywhere in the UI and pieced together with other items to create new UI elements.
 */
export const enableViewCulling= createNativeFlagGetter('enableViewCulling', false);
/**
 * Enables View Recycling. When enabled, individual ViewManagers must still opt-in.
 */
export const enableViewRecycling= createNativeFlagGetter('enableViewRecycling', false);
/**
 * Enables View Recycling for <ScrollView> via ReactViewGroup/ReactViewManager.
 */
export const enableViewRecyclingForScrollView= createNativeFlagGetter('enableViewRecyclingForScrollView', false);
/**
 * Enables View Recycling for <Text> via ReactTextView/ReactTextViewManager.
 */
export const enableViewRecyclingForText= createNativeFlagGetter('enableViewRecyclingForText', true);
/**
 * Enables View Recycling for <View> via ReactViewGroup/ReactViewManager.
 */
export const enableViewRecyclingForView= createNativeFlagGetter('enableViewRecyclingForView', true);
/**
 * Enables VirtualView debug features such as logging and overlays.
 */
export const enableVirtualViewDebugFeatures= createNativeFlagGetter('enableVirtualViewDebugFeatures', false);
/**
 * Enables reading render state when dispatching VirtualView events.
 */
export const enableVirtualViewRenderState= createNativeFlagGetter('enableVirtualViewRenderState', true);
/**
 * Enables window focus detection for prioritizing VirtualView events.
 */
export const enableVirtualViewWindowFocusDetection= createNativeFlagGetter('enableVirtualViewWindowFocusDetection', false);
/**
 * Enable Web Performance APIs (Performance Timeline, User Timings, etc.) by default.
 */
export const enableWebPerformanceAPIsByDefault= createNativeFlagGetter('enableWebPerformanceAPIsByDefault', false);
/**
 * Uses the default event priority instead of the discreet event priority by default when dispatching events from Fabric to React.
 */
export const fixMappingOfEventPrioritiesBetweenFabricAndReact= createNativeFlagGetter('fixMappingOfEventPrioritiesBetweenFabricAndReact', false);
/**
 * Flag determining if the React Native DevTools (Fusebox) CDP backend should be enabled in release builds. This flag is global and should not be changed across React Host lifetimes.
 */
export const fuseboxEnabledRelease= createNativeFlagGetter('fuseboxEnabledRelease', false);
/**
 * Enable network inspection support in the React Native DevTools CDP backend. Requires `enableBridgelessArchitecture`. This flag is global and should not be changed across React Host lifetimes.
 */
export const fuseboxNetworkInspectionEnabled= createNativeFlagGetter('fuseboxNetworkInspectionEnabled', false);
/**
 * Hides offscreen VirtualViews on iOS by setting hidden = YES to avoid extra cost of views
 */
export const hideOffscreenVirtualViewsOnIOS= createNativeFlagGetter('hideOffscreenVirtualViewsOnIOS', false);
/**
 * Enable the V2 in-app Performance Monitor. This flag is global and should not be changed across React Host lifetimes.
 */
export const perfMonitorV2Enabled= createNativeFlagGetter('perfMonitorV2Enabled', false);
/**
 * Number cached PreparedLayouts in TextLayoutManager cache
 */
export const preparedTextCacheSize= createNativeFlagGetter('preparedTextCacheSize', 200);
/**
 * Enables a new mechanism in ShadowTree to prevent problems caused by multiple threads trying to commit concurrently. If a thread tries to commit a few times unsuccessfully, it will acquire a lock and try again.
 */
export const preventShadowTreeCommitExhaustion= createNativeFlagGetter('preventShadowTreeCommitExhaustion', false);
/**
 * Releases the cached image data when it is consumed by the observers.
 */
export const releaseImageDataWhenConsumed= createNativeFlagGetter('releaseImageDataWhenConsumed', false);
/**
 * Function used to enable / disable Pressibility from using W3C Pointer Events for its hover callbacks
 */
export const shouldPressibilityUseW3CPointerEventsForHover= createNativeFlagGetter('shouldPressibilityUseW3CPointerEventsForHover', false);
/**
 * Skip activity identity assertion in ReactHostImpl::onHostPause()
 */
export const skipActivityIdentityAssertionOnHostPause= createNativeFlagGetter('skipActivityIdentityAssertionOnHostPause', false);
/**
 * A flag to tell Fabric to sweep active touches from JSTouchDispatcher in Android when a child native gesture is started.
 */
export const sweepActiveTouchOnChildNativeGesturesAndroid= createNativeFlagGetter('sweepActiveTouchOnChildNativeGesturesAndroid', false);
/**
 * Enables storing js caller stack when creating promise in native module. This is useful in case of Promise rejection and tracing the cause.
 */
export const traceTurboModulePromiseRejectionsOnAndroid= createNativeFlagGetter('traceTurboModulePromiseRejectionsOnAndroid', false);
/**
 * When enabled, runtime shadow node references will be updated during the commit. This allows running RSNRU from any thread without corrupting the renderer state.
 */
export const updateRuntimeShadowNodeReferencesOnCommit= createNativeFlagGetter('updateRuntimeShadowNodeReferencesOnCommit', false);
/**
 * In Bridgeless mode, use the always available javascript error reporting pipeline.
 */
export const useAlwaysAvailableJSErrorHandling= createNativeFlagGetter('useAlwaysAvailableJSErrorHandling', false);
/**
 * Should this application enable the Fabric Interop Layer for Android? If yes, the application will behave so that it can accept non-Fabric components and render them on Fabric. This toggle is controlling extra logic such as custom event dispatching that are needed for the Fabric Interop Layer to work correctly.
 */
export const useFabricInterop= createNativeFlagGetter('useFabricInterop', true);
/**
 * Use a native implementation of equals in NativeReadableArray.
 */
export const useNativeEqualsInNativeReadableArrayAndroid= createNativeFlagGetter('useNativeEqualsInNativeReadableArrayAndroid', true);
/**
 * Use a native implementation of TransformHelper
 */
export const useNativeTransformHelperAndroid= createNativeFlagGetter('useNativeTransformHelperAndroid', true);
/**
 * When enabled, the native view configs are used in bridgeless mode.
 */
export const useNativeViewConfigsInBridgelessMode= createNativeFlagGetter('useNativeViewConfigsInBridgelessMode', false);
/**
 * Uses an optimized mechanism for event batching on Android that does not need to wait for a Choreographer frame callback.
 */
export const useOptimizedEventBatchingOnAndroid= createNativeFlagGetter('useOptimizedEventBatchingOnAndroid', false);
/**
 * Instead of using folly:, use jsi::Value
 */
export const useRawPropsJsiValue= createNativeFlagGetter('useRawPropsJsiValue', true);
/**
 * Use the state stored on the source shadow node when cloning it instead of reading in the most recent state on the shadow node family.
 */
export const useShadowNodeStateOnClone= createNativeFlagGetter('useShadowNodeStateOnClone', false);
/**
 * In Bridgeless mode, should legacy NativeModules use the TurboModule system?
 */
export const useTurboModuleInterop= createNativeFlagGetter('useTurboModuleInterop', false);
/**
 * When enabled, NativeModules will be executed by using the TurboModule system
 */
export const useTurboModules= createNativeFlagGetter('useTurboModules', false);
/**
 * Sets a hysteresis window for transition between prerender and hidden modes.
 */
export const virtualViewHysteresisRatio= createNativeFlagGetter('virtualViewHysteresisRatio', 0);
/**
 * Initial prerender ratio for VirtualView.
 */
export const virtualViewPrerenderRatio= createNativeFlagGetter('virtualViewPrerenderRatio', 5);

/**
 * Overrides the feature flags with the provided methods.
 * NOTE: Only JS-only flags can be overridden from JavaScript using this API.
 */
export const override = setOverrides;
