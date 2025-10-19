const React = require('react');

function ImageView(props) {
  return React.createElement('div', null, props.children || null);
}

module.exports = ImageView;
