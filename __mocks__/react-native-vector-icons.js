const React = require('react');

function Icon(props) {
  return React.createElement('Icon', props, props.children);
}

Icon.getImageSource = () => Promise.resolve(0);
Icon.loadFont = () => Promise.resolve();

module.exports = Icon;
