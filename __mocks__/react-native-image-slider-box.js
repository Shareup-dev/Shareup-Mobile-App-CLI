const React = require('react');

function SliderBox(props) {
  // minimal mock: render a div with children or images
  return React.createElement('div', null, props.children || null);
}

module.exports = { SliderBox };
