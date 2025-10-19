const React = require('react');

function Video(props) {
  return React.createElement('div', null, props.children || null);
}

module.exports = Video;
