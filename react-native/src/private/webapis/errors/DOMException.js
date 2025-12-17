/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 */

/**
 * This module implements the `DOMException` interface from WebIDL.
 * See https://webidl.spec.whatwg.org/#idl-DOMException.
 */

// flowlint unsafe-getters-setters:off

import {setPlatformObject} from '../webidl/PlatformObjects';

const ERROR_NAME_TO_ERROR_CODE_MAP: {[string]: number} = {
  IndexSizeError,
  HierarchyRequestError,
  WrongDocumentError,
  InvalidCharacterError,
  NoModificationAllowedError,
  NotFoundError,
  NotSupportedError,
  InUseAttributeError,
  InvalidStateError,
  SyntaxError,
  InvalidModificationError,
  NamespaceError,
  InvalidAccessError,
  TypeMismatchError,
  SecurityError,
  NetworkError,
  AbortError,
  URLMismatchError,
  QuotaExceededError,
  TimeoutError,
  InvalidNodeTypeError,
  DataCloneError,
};

const ERROR_CODES: {[string]: number} = {
  INDEX_SIZE_ERR,
  DOMSTRING_SIZE_ERR,
  HIERARCHY_REQUEST_ERR,
  WRONG_DOCUMENT_ERR,
  INVALID_CHARACTER_ERR,
  NO_DATA_ALLOWED_ERR,
  NO_MODIFICATION_ALLOWED_ERR,
  NOT_FOUND_ERR,
  NOT_SUPPORTED_ERR,
  INUSE_ATTRIBUTE_ERR,
  INVALID_STATE_ERR,
  SYNTAX_ERR,
  INVALID_MODIFICATION_ERR,
  NAMESPACE_ERR,
  INVALID_ACCESS_ERR,
  VALIDATION_ERR,
  TYPE_MISMATCH_ERR,
  SECURITY_ERR,
  NETWORK_ERR,
  ABORT_ERR,
  URL_MISMATCH_ERR,
  QUOTA_EXCEEDED_ERR,
  TIMEOUT_ERR,
  INVALID_NODE_TYPE_ERR,
  DATA_CLONE_ERR,
};

/* eslint-disable @react-native/monorepo/require-extends-error */
// $FlowExpectedError[incompatible-variance] name is writable in Error but not in DOMException, but this is how it works on Web.
export default class DOMException extends Error {
  static +INDEX_SIZE_ERR;
  static +DOMSTRING_SIZE_ERR;
  static +HIERARCHY_REQUEST_ERR;
  static +WRONG_DOCUMENT_ERR;
  static +INVALID_CHARACTER_ERR;
  static +NO_DATA_ALLOWED_ERR;
  static +NO_MODIFICATION_ALLOWED_ERR;
  static +NOT_FOUND_ERR;
  static +NOT_SUPPORTED_ERR;
  static +INUSE_ATTRIBUTE_ERR;
  static +INVALID_STATE_ERR;
  static +SYNTAX_ERR;
  static +INVALID_MODIFICATION_ERR;
  static +NAMESPACE_ERR;
  static +INVALID_ACCESS_ERR;
  static +VALIDATION_ERR;
  static +TYPE_MISMATCH_ERR;
  static +SECURITY_ERR;
  static +NETWORK_ERR;
  static +ABORT_ERR;
  static +URL_MISMATCH_ERR;
  static +QUOTA_EXCEEDED_ERR;
  static +TIMEOUT_ERR;
  static +INVALID_NODE_TYPE_ERR;
  static +DATA_CLONE_ERR;

  +INDEX_SIZE_ERR;
  +DOMSTRING_SIZE_ERR;
  +HIERARCHY_REQUEST_ERR;
  +WRONG_DOCUMENT_ERR;
  +INVALID_CHARACTER_ERR;
  +NO_DATA_ALLOWED_ERR;
  +NO_MODIFICATION_ALLOWED_ERR;
  +NOT_FOUND_ERR;
  +NOT_SUPPORTED_ERR;
  +INUSE_ATTRIBUTE_ERR;
  +INVALID_STATE_ERR;
  +SYNTAX_ERR;
  +INVALID_MODIFICATION_ERR;
  +NAMESPACE_ERR;
  +INVALID_ACCESS_ERR;
  +VALIDATION_ERR;
  +TYPE_MISMATCH_ERR;
  +SECURITY_ERR;
  +NETWORK_ERR;
  +ABORT_ERR;
  +URL_MISMATCH_ERR;
  +QUOTA_EXCEEDED_ERR;
  +TIMEOUT_ERR;
  +INVALID_NODE_TYPE_ERR;
  +DATA_CLONE_ERR;

  #name;
  #code;

  constructor(message?, name?) {
    super(message);

    if (typeof name === 'undefined') {
      this.#name = 'Error';
      this.#code = 0;
    } else {
      this.#name = String(name);
      this.#code = ERROR_NAME_TO_ERROR_CODE_MAP[this.name] ?? 0;
    }
  }

  get name(): string {
    return this.#name;
  }

  get code(): number {
    return this.#code;
  }
}

for (const code in ERROR_CODES) {
  Object.defineProperty(DOMException, code, {
    enumerable,
    value,
  });

  Object.defineProperty(DOMException.prototype, code, {
    enumerable,
    value,
  });
}

setPlatformObject(DOMException, {
  clone=> new DOMException(exception.message, exception.name),
});
