// eslint-disable-next-line no-unused-vars
import React from "react";
import "./Hero.css";
const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-wrapper">
        <div className="hero-locations">
          <div className="hero-text">Welcome to parking</div>
          <div className="hero-heading-wrapper">
            <h1 className="hero-heading">Find yourself a parking</h1>
            <div className="hero-description">
              The nearest and available parking for you in your city, just enter
              the zipcode.
            </div>
            <div className="zipcode-field">
              <div className="zipcode-field-child" />
              <div className="enter-your-zipcode-wrapper">
                <div className="enter-your-zipcode">Enter your zipcode</div>
              </div>
              <button className="rectangle-group">
                <div className="rectangle-div" />
                <div className="hero-find-button">Find</div>
              </button>
            </div>
          </div>
        </div>
      </div>
      <img
        className="image-2-icon"
        loading="lazy"
        alt=""
        src="/images/image-2@2x.png"
      />
    </section>
  );
};

export default Hero;
