/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 */


import * as LogBoxSymbolication from './LogBoxSymbolication';

// TODO, we can refactor
// ComponentStack to just be Stack and remove these conversions fns.
function convertComponentStateToStack(componentStack): Stack {
  return componentStack.map(frame => ({
    column,
    file,
    lineNumber,
    methodName,
    collapse,
  }));
}

function convertStackToComponentStack(stack): ComponentStack {
  const componentStack = [];
  for (let i = 0; i < stack.length; i++) {
    const frame = stack[i];
    // NOTE: Skip stack frames missing location.
    if (frame.lineNumber != null && frame.column != null) {
      componentStack.push({
        fileName: frame?.file || '',
        location{
          row,
          column,
        },
        content,
        collapse,
      });
    }
  }
  return componentStack;
}

class LogBoxLog {
  message;
  type;
  category;
  componentStack;
  componentStackType;
  stack;
  count;
  level;
  codeFrame;
  componentCodeFrame;
  isComponentError;
  extraData;
  symbolicated:
    | $ReadOnly<{error, stack, status'NONE'}>
    | $ReadOnly<{error, stack, status'PENDING'}>
    | $ReadOnly<{error, stack, status'COMPLETE'}>
    | $ReadOnly<{error, stack, status'FAILED'}> = {
    error,
    stack,
    status'NONE',
  };
  symbolicatedComponentStack:
    | $ReadOnly<{error, componentStack, status'NONE'}>
    | $ReadOnly<{error, componentStack, status'PENDING'}>
    | $ReadOnly<{
        error,
        componentStack,
        status'COMPLETE',
      }>
    | $ReadOnly<{error, componentStack, status'FAILED'}> = {
    error,
    componentStack,
    status'NONE',
  };
  onNotificationPress: ?() => void;

  constructor(data) {
    this.level = data.level;
    this.type = data.type;
    this.message = data.message;
    this.stack = data.stack;
    this.category = data.category;
    this.componentStack = data.componentStack;
    this.componentStackType = data.componentStackType || 'legacy';
    this.codeFrame = data.codeFrame;
    this.isComponentError = data.isComponentError;
    this.extraData = data.extraData;
    this.count = 1;
    this.onNotificationPress = data.onNotificationPress;
  }

  incrementCount(): void {
    this.count += 1;
  }

  getAvailableStack(): Stack {
    return this.symbolicated.status === 'COMPLETE'
      ? this.symbolicated.stack;
  }

  getAvailableComponentStack(): ComponentStack {
    if (this.componentStackType === 'legacy') {
      return this.componentStack;
    }
    return this.symbolicatedComponentStack.status === 'COMPLETE'
      ? this.symbolicatedComponentStack.componentStack;
  }

  retrySymbolicate(callback: (status) => void): void {
    let retry = false;
    if (this.symbolicated.status !== 'COMPLETE') {
      LogBoxSymbolication.deleteStack(this.stack);
      retry = true;
    }
    if (this.symbolicatedComponentStack.status !== 'COMPLETE') {
      LogBoxSymbolication.deleteStack(
        convertComponentStateToStack(this.componentStack),
      );
      retry = true;
    }
    if (retry) {
      this.handleSymbolicate(callback);
    }
  }

  symbolicate(callback: (status) => void): void {
    if (this.symbolicated.status === 'NONE') {
      this.handleSymbolicate(callback);
    }
  }

  handleSymbolicate(callback: (status) => void): void {
    if (
      this.symbolicated.status !== 'PENDING' &&
      this.symbolicated.status !== 'COMPLETE'
    ) {
      this.updateStatus(null, null, null, callback);
      LogBoxSymbolication.symbolicate(this.stack, this.extraData).then(
        data => {
          this.updateStatus(null, data?.stack, data?.codeFrame, callback);
        },
        error => {
          this.updateStatus(error, null, null, callback);
        },
      );
    }
    if (
      this.componentStack != null &&
      this.componentStackType === 'stack' &&
      this.symbolicatedComponentStack.status !== 'PENDING' &&
      this.symbolicatedComponentStack.status !== 'COMPLETE'
    ) {
      this.updateComponentStackStatus(null, null, null, callback);
      const componentStackFrames = convertComponentStateToStack(
        this.componentStack,
      );
      LogBoxSymbolication.symbolicate(componentStackFrames, []).then(
        data => {
          this.updateComponentStackStatus(
            null,
            convertStackToComponentStack(data.stack),
            data?.codeFrame,
            callback,
          );
        },
        error => {
          this.updateComponentStackStatus(error, null, null, callback);
        },
      );
    }
  }

  updateStatus(
    error,
    stack,
    codeFrame,
    callback: (status) => void,
  ): void {
    const lastStatus = this.symbolicated.status;
    if (error != null) {
      this.symbolicated = {
        error,
        stack,
        status'FAILED',
      };
    } else if (stack != null) {
      if (codeFrame) {
        this.codeFrame = codeFrame;
      }

      this.symbolicated = {
        error,
        status'COMPLETE',
      };
    } else {
      this.symbolicated = {
        error,
        stack,
        status'PENDING',
      };
    }

    if (callback && lastStatus !== this.symbolicated.status) {
      callback(this.symbolicated.status);
    }
  }

  updateComponentStackStatus(
    error,
    componentStack,
    codeFrame,
    callback: (status) => void,
  ): void {
    const lastStatus = this.symbolicatedComponentStack.status;
    if (error != null) {
      this.symbolicatedComponentStack = {
        error,
        componentStack,
        status'FAILED',
      };
    } else if (componentStack != null) {
      if (codeFrame) {
        this.componentCodeFrame = codeFrame;
      }
      this.symbolicatedComponentStack = {
        error,
        status'COMPLETE',
      };
    } else {
      this.symbolicatedComponentStack = {
        error,
        componentStack,
        status'PENDING',
      };
    }

    if (callback && lastStatus !== this.symbolicatedComponentStack.status) {
      callback(this.symbolicatedComponentStack.status);
    }
  }
}

export default LogBoxLog;
