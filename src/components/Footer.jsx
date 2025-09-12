import React from 'react';

const Footer = () => (
  <div className="ui inverted vertical footer segment">
    <div className="ui container">
      <div className="ui three column grid">
        <div className="column">
          <h4>Explore</h4>
          <div className="ui link list">
            <a className="item" href="#">Home</a>
            <a className="item" href="#">Articles</a>
            <a className="item" href="#">Tutorials</a>
          </div>
        </div>
        <div className="column">
          <h4>Support</h4>
          <div className="ui link list">
            <a className="item" href="#">FAQs</a>
            <a className="item" href="#">Help</a>
            <a className="item" href="#">Contact Us</a>
          </div>
        </div>
        <div className="column">
          <h4>Stay connected</h4>
          <div className="ui horizontal list">
            <a className="item" href="#"><i className="facebook icon"></i></a>
            <a className="item" href="#"><i className="twitter icon"></i></a>
            <a className="item" href="#"><i className="instagram icon"></i></a>
          </div>
        </div>
      </div>
      <div className="ui center aligned">
        DEV@Deakin 2022
        <div className="ui horizontal list">
          <a className="item" href="#">Privacy Policy</a>
          <a className="item" href="#">Terms</a>
          <a className="item" href="#">Code of Conduct</a>
        </div>
      </div>
    </div>
  </div>
);

export default Footer;