/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 */



export interface EventSubscription {
  remove();
}

export interface IEventEmitter<
  TEventToArgsMap: $ReadOnly<Record<string, $ReadOnlyArray {
  addListener<TEvent: $Keys(
    eventType,
    listener(...args) => mixed,
    context?);

  emit<TEvent: $Keys(
    eventType,
    ...args);

  removeAllListeners<TEvent: $Keys(eventType?);

  listenerCount<TEvent: $Keys(eventType);
}

interface Registration {
  +context;
  +listener: (...args) => mixed;
  +remove: () => void;
}

/**
 * EventEmitter manages listeners and publishes events to them.
 *
 * EventEmitter accepts a single type parameter that defines the valid events
 * and associated listener argument(s).
 *
 * @example
 *
 *   const emitter = new EventEmitter<{
 *     success,
 *     error,
 *   }>();
 *
 *   emitter.on('success', (statusCode, responseText) => {...});
 *   emitter.emit('success', 200, '...');
 *
 *   emitter.on('error', error => {...});
 *   emitter.emit('error', new Error('Resource not found'));
 *
 */
export default class EventEmitter<
  TEventToArgsMap: $ReadOnly<
    Record<string, $ReadOnlyArray = $ReadOnly<Record<string, $ReadOnlyArray
{
  #registry;

  constructor() {
    
    this.#registry = {};
  }

  /**
   * Registers a listener that is called when the supplied event is emitted.
   * Returns a subscription that has a `remove` method to undo registration.
   */
  addListener<TEvent: $Keys(
    eventType,
    listener(...args) => mixed,
    context): EventSubscription {
    if (typeof listener !== 'function') {
      throw new TypeError(
        'EventEmitter.addListener(...): 2nd argument must be a function.',
      );
    }
    const registrations = allocate<
      TEventToArgsMap,
      $Keys,
      TEventToArgsMap[TEvent],
    >(this.#registry, eventType);
    const registration= {
      context,
      listener,
      remove(): void {
        registrations.delete(registration);
      },
    };
    registrations.add(registration);
    return registration;
  }

  /**
   * Emits the supplied event. Additional arguments supplied to `emit` will be
   * passed through to each of the registered listeners.
   *
   * If a listener modifies the listeners registered for the same event, those
   * changes will not be reflected in the current invocation of `emit`.
   */
  emit<TEvent: $Keys(
    eventType,
    ...args): void {
    const registrations=
      this.#registry[eventType];
    if (registrations != null) {
      // Copy `registrations` to take a snapshot when we invoke `emit`, in case
      // registrations are added or removed when listeners are invoked.
      for (const registration of Array.from(registrations)) {
        
        registration.listener.apply(registration.context, args);
      }
    }
  }

  /**
   * Removes all registered listeners.
   */
  removeAllListeners<TEvent: $Keys(
    eventType?): void {
    if (eventType == null) {
      
      this.#registry = {};
    } else {
      delete this.#registry[eventType];
    }
  }

  /**
   * Returns the number of registered listeners for the supplied event.
   */
  listenerCount<TEvent: $Keys(eventType): number {
    const registrations=
      this.#registry[eventType];
    return registrations == null ? 0;
  }
}

function allocate<
  TEventToArgsMap: $ReadOnly<Record<string, $ReadOnlyArray,
  TEvent$Keys(
  registry,
  eventType)> {
  let registrations=
    registry[eventType];
  if (registrations == null) {
    registrations = new Set();
    registry[eventType] = registrations;
  }
  return registrations;
}
