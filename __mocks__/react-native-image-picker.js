// Minimal mock for react-native-image-picker used in tests
module.exports = {
  launchImageLibrary: (options, callback) => {
    if (typeof options === 'function') {
      callback = options;
    }
    const response = { didCancel: false, assets: [{ uri: 'file://image.jpg', fileName: 'image.jpg' }] };
    if (callback) callback(response);
    return Promise.resolve(response);
  },
  launchCamera: (options, callback) => {
    const response = { didCancel: false, assets: [{ uri: 'file://photo.jpg', fileName: 'photo.jpg' }] };
    if (callback) callback(response);
    return Promise.resolve(response);
  },
  openSettings: () => Promise.resolve(),
};
