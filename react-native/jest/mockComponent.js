/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 */

import * as React from 'react';
import {createElement} from 'react';


/**
 * WARNING: The `moduleName` must be relative to this file's directory, which is
 * a major footgun. Be careful when using this function!
 */
export default function mockComponent<
  TComponentModule>(
  moduleName,
  instanceMethods: ?interface {},
  isESModule)>
  : TComponentModule & typeof instanceMethods {
  const RealComponent= isESModule
    ? 
      jest.requireActual<TComponentModule>(moduleName).default>(moduleName);

  const SuperClass=
    typeof RealComponent === 'function' &&
    RealComponent.prototype.constructor instanceof React.Component
      ? RealComponent;

  const name =
    RealComponent.displayName ??
    RealComponent.name ??
    
    (RealComponent.render == null
      ? 'Unknown'
      : 
        (RealComponent.render.displayName ?? RealComponent.render.name));

  const nameWithoutPrefix = name.replace(/^(RCT|RK)/, '');

  const Component = class extends SuperClass {
    static displayName= 'Component';

    render(): React.Node {
      
      const props = {...RealComponent.defaultProps};

      if (this.props) {
        Object.keys(this.props).forEach(prop => {
          // We can't just assign props on top of defaultProps
          // because React treats undefined as special and different from null.
          // If a prop is specified but set to undefined it is ignored and the
          // default prop is used instead. If it is set to null, then the
          // null value overwrites the default value.
          if (this.props[prop] !== undefined) {
            props[prop] = this.props[prop];
          }
        });
      }

      
      
      return createElement(nameWithoutPrefix, props, this.props.children);
    }
  };

  Object.defineProperty(Component, 'name', {
    value,
    writable,
    enumerable,
    configurable,
  });

  Component.displayName = nameWithoutPrefix;

  
  Object.keys(RealComponent).forEach(classStatic => {
    Component[classStatic] = RealComponent[classStatic];
  });

  if (instanceMethods != null) {
    
    Object.assign(Component.prototype, instanceMethods);
  }

  
  return Component;
}
