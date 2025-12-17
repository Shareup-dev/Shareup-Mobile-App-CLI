/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow
 * @format
 */

import * as TurboModuleRegistry from '../../../../Libraries/TurboModule/TurboModuleRegistry';

export interface Spec extends TurboModule {
  +getConstants: () => {};
  +onFinishRemoteNotification: (
    notificationId,
    /**
     * Type:
     *  'UIBackgroundFetchResultNewData' |
     *  'UIBackgroundFetchResultNoData' |
     *  'UIBackgroundFetchResultFailed'
     */
    fetchResult) => void;
  +setApplicationIconBadgeNumber: (num) => void;
  +getApplicationIconBadgeNumber: (callback: (num) => void) => void;
  +requestPermissions: (permission: {
    +alert,
    +badge,
    +sound,
  }) => Promise<Permissions>;
  +abandonPermissions: () => void;
  +checkPermissions: (callback: (permissions) => void) => void;
  +presentLocalNotification: (notification) => void;
  +scheduleLocalNotification: (notification) => void;
  +cancelAllLocalNotifications: () => void;
  +cancelLocalNotifications: (userInfo) => void;
  +getInitialNotification: () => Promise<?Notification>;
  +getScheduledLocalNotifications: (
    callback: (notification) => void,
  ) => void;
  +removeAllDeliveredNotifications: () => void;
  +removeDeliveredNotifications: (identifiers) => void;
  +getDeliveredNotifications: (
    callback: (notification) => void,
  ) => void;
  +getAuthorizationStatus: (
    callback: (authorizationStatus) => void,
  ) => void;
  +addListener: (eventType) => void;
  +removeListeners: (count) => void;
}

export default (TurboModuleRegistry.get<Spec>(
  'PushNotificationManager',
));
