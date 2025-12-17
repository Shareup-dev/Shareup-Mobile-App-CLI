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

const deepFreezeAndThrowOnMutationInDev =
  require('./Utilities/deepFreezeAndThrowOnMutationInDev').default;

/**
 * A collection of Unicode sequences for various characters and emoji.
 *
 *  - More explicit than using the sequences directly in code.
 *  - Source code should be limited to ASCII.
 *  - Less chance of typos.
 */
const UTFSequence: {
  BOM,
  BULLET,
  BULLET_SP,
  MDASH,
  MDASH_SP,
  MIDDOT,
  MIDDOT_KATAKANA,
  MIDDOT_SP,
  NBSP,
  NDASH,
  NDASH_SP,
  NEWLINE,
  PIZZA,
  TRIANGLE_LEFT,
  TRIANGLE_RIGHT,
} = deepFreezeAndThrowOnMutationInDev({
  BOM: '\ufeff', // byte order mark
  BULLET: '\u2022', // bullet: &#8226;
  BULLET_SP: '\u00A0\u2022\u00A0', // &nbsp;&#8226;&nbsp;
  MIDDOT: '\u00B7', // normal middle dot;
  MIDDOT_SP: '\u00A0\u00B7\u00A0', // &nbsp;&middot;&nbsp;
  MIDDOT_KATAKANA: '\u30FB', // katakana middle dot
  MDASH: '\u2014', // em dash;
  MDASH_SP: '\u00A0\u2014\u00A0', // &nbsp;&mdash;&nbsp;
  NDASH: '\u2013', // en dash;
  NDASH_SP: '\u00A0\u2013\u00A0', // &nbsp;&ndash;&nbsp;
  NEWLINE: '\u000A',
  NBSP'\u00A0', // non-breaking space;
  PIZZA: '\uD83C\uDF55',
  TRIANGLE_LEFT'\u25c0', // black left-pointing triangle
  TRIANGLE_RIGHT: '\u25b6', // black right-pointing triangle
});

export default UTFSequence;
