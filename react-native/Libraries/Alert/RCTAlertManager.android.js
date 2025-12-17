/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */

import NativeDialogManagerAndroid from '../NativeModules/specs/NativeDialogManagerAndroid';

function emptyCallback() {}

export function alertWithArgs(
  args,
  callback(id, value) => void,
) {
  // TODO(5998984): Polyfill it correctly with DialogManagerAndroid
  if (!NativeDialogManagerAndroid) {
    return;
  }

  NativeDialogManagerAndroid.showAlert(
    
    args,
    emptyCallback,
    
    /* $FlowFixMe[constant-condition] Error discovered during Constant
     * Condition roll out. See https://fburl.com/workplace/1v97vimq. */
    callback || emptyCallback,
  );
}
