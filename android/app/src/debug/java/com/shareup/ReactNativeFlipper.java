/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * <p>This source code is licensed under the MIT license found in the LICENSE file in the root
 * directory of this source tree.
 */
package com.shareup;

/**
 * Stub initializer for Flipper in CI environments where Flipper SDKs aren't available.
 * Keeps the debug initializer present but inert so builds that lack Flipper deps compile.
 */
public class ReactNativeFlipper {
  public static void initializeFlipper(android.content.Context context, com.facebook.react.ReactInstanceManager reactInstanceManager) {
    // No-op for CI builds without Flipper dependencies.
  }
}
