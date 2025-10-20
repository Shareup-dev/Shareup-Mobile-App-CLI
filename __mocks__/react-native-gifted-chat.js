const React = require('react');

function GiftedChat(props) {
  return React.createElement('div', null, props.children || null);
}

function Bubble(props) {
  return React.createElement('div', null, props.children || null);
}

function Send(props) {
  return React.createElement('button', null, props.children || null);
}

module.exports = {
  GiftedChat,
  Bubble,
  Send,
};
