/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 */

'use strict';


const parseHermesStack = require('./parseHermesStack').default;

function convertHermesStack(stack)> {
  const frames= [];
  for (const entry of stack.entries) {
    if (entry.type !== 'FRAME') {
      continue;
    }
    const {location, functionName} = entry;
    if (location.type === 'NATIVE' || location.type === 'INTERNAL_BYTECODE') {
      continue;
    }
    frames.push({
      methodName,
      file,
      lineNumber,
      column=== 'SOURCE'
          ? location.column1Based - 1,
    });
  }
  return frames;
}

export default function parseErrorStack(
  errorStack?)> {
  if (errorStack == null) {
    return [];
  }

  const stacktraceParser = require('stacktrace-parser');
  const parsedStack = Array.isArray(errorStack)
    ? errorStack
    : global.HermesInternal
      ? convertHermesStack(parseHermesStack(errorStack))
      : stacktraceParser.parse(errorStack).map((frame)=> ({
          ...frame,
          column!= null ? frame.column - 1,
        }));

  return parsedStack;
}
