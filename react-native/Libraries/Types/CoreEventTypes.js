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
 * https://developer.mozilla.org/en-US/docs/Web/API/UIEvent
 */
export interface NativeUIEvent {
  /**
   * Returns a long with details about the event, depending on the event type.
   */
  +detail;
}

/**
 * https://developer.mozilla.org/en-US/docs/Web/API/MouseEvent
 */
export interface NativeMouseEvent extends NativeUIEvent {
  /**
   * The X coordinate of the mouse pointer in global (screen) coordinates.
   */
  +screenX;
  /**
   * The Y coordinate of the mouse pointer in global (screen) coordinates.
   */
  +screenY;
  /**
   * The X coordinate of the mouse pointer relative to the whole document.
   */
  +pageX;
  /**
   * The Y coordinate of the mouse pointer relative to the whole document.
   */
  +pageY;
  /**
   * The X coordinate of the mouse pointer in local (DOM content) coordinates.
   */
  +clientX;
  /**
   * The Y coordinate of the mouse pointer in local (DOM content) coordinates.
   */
  +clientY;
  /**
   * Alias for NativeMouseEvent.clientX
   */
  +x;
  /**
   * Alias for NativeMouseEvent.clientY
   */
  +y;
  /**
   * Returns true if the control key was down when the mouse event was fired.
   */
  +ctrlKey;
  /**
   * Returns true if the shift key was down when the mouse event was fired.
   */
  +shiftKey;
  /**
   * Returns true if the alt key was down when the mouse event was fired.
   */
  +altKey;
  /**
   * Returns true if the meta key was down when the mouse event was fired.
   */
  +metaKey;
  /**
   * The button number that was pressed (if applicable) when the mouse event was fired.
   */
  +button;
  /**
   * The buttons being depressed (if any) when the mouse event was fired.
   */
  +buttons;
  /**
   * The secondary target for the event, if there is one.
   */
  +relatedTarget;
  // offset is proposed: https://drafts.csswg.org/cssom-view/#extensions-to-the-mouseevent-interface
  /**
   * The X coordinate of the mouse pointer between that event and the padding edge of the target node
   */
  +offsetX;
  /**
   * The Y coordinate of the mouse pointer between that event and the padding edge of the target node
   */
  +offsetY;
}

/**
 * https://developer.mozilla.org/en-US/docs/Web/API/PointerEvent
 */
export interface NativePointerEvent extends NativeMouseEvent {
  /**
   * A unique identifier for the pointer causing the event.
   */
  +pointerId;
  /**
   * The width (magnitude on the X axis), in CSS pixels, of the contact geometry of the pointer
   */
  +width;
  /**
   * The height (magnitude on the Y axis), in CSS pixels, of the contact geometry of the pointer.
   */
  +height;
  /**
   * The normalized pressure of the pointer input in the range 0 to 1, where 0 and 1 represent
   * the minimum and maximum pressure the hardware is capable of detecting, respectively.
   */
  +pressure;
  /**
   * The normalized tangential pressure of the pointer input (also known as barrel pressure or
   * cylinder stress) in the range -1 to 1, where 0 is the neutral position of the control.
   */
  +tangentialPressure;
  /**
   * The plane angle (in degrees, in the range of -90 to 90) between the Y–Z plane and the plane
   * containing both the pointer (e.g. pen stylus) axis and the Y axis.
   */
  +tiltX;
  /**
   * The plane angle (in degrees, in the range of -90 to 90) between the X–Z plane and the plane
   * containing both the pointer (e.g. pen stylus) axis and the X axis.
   */
  +tiltY;
  /**
   * The clockwise rotation of the pointer (e.g. pen stylus) around its major axis in degrees,
   * with a value in the range 0 to 359.
   */
  +twist;
  /**
   * Indicates the device type that caused the event (mouse, pen, touch, etc.)
   */
  +pointerType;
  /**
   * Indicates if the pointer represents the primary pointer of this pointer type.
   */
  +isPrimary;
}
