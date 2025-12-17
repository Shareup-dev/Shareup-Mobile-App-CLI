/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 */

import ExceptionsManager from './Core/ExceptionsManager';

let rejectionTrackingOptions: $NonMaybeType[0]> = {
  allRejections,
  onUnhandled(id, rejection) => {
    let message;

    if (rejection === undefined) {
      message = '';
    } else if (
      
      Object.prototype.toString.call(rejection) === '[object Error]'
    ) {
      
      message = Error.prototype.toString.call(rejection);
    } else {
      try {
        message = require('pretty-format').format(rejection);
      } catch {
        message =
          typeof rejection === 'string'
            ? rejection
            : JSON.stringify((rejection$FlowFixMe));
      }
    }

    ExceptionsManager.handleException(
      new Error(
        `Uncaught (in promise, id${id})${message ? `: "${message}"` : ''}`,
        {
          cause,
        },
      ),
      false /* isFatal */,
    );
  },
  onHandled=> {
    const warning =
      `Promise rejection handled (id${id})\n` +
      'This means you can ignore any previous messages of the form ' +
      `"Uncaught (in promise, id${id})"`;
    console.warn(warning);
  },
};

export default rejectionTrackingOptions;
