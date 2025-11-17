import React from "react";
import "./Card2.module.css";

export default function Card2() {
  return (
    <div className="grid">
      <div className="card">
        <div className="top" style={{ background: "#ffffff" }}>
          <img src="pics/max.png" className="shoe" alt="shoe" />
          <img src="pics/heart.png" className="heart" alt="heart" />
        </div>
        <img src="pics/pick.png" className="pick" alt="color picks" />
        <div className="content">
          <div className="title">Nike Air Max 270</div>
          <div className="subtitle">WOMEN SHOES</div>
          <div className="price-box">
            <span className="price">$139.99</span>
            <span className="old-price">$169.99</span>
          </div>
          <div className="btn">ADD TO CART</div>
        </div>
      </div>

      <div className="card">
        <div className="top" style={{ background: "#111c2f" }}>
          <div className="badge">10% OFF</div>
          <img src="pics/max.png" className="shoe" alt="shoe" />
        </div>
        <img src="pics/pick.png" className="pick" alt="color picks" />
        <div className="content">
          <div className="subtitle">WOMEN SHOES</div>
          <div className="title">Nike Air Max 270</div>
          <div className="price-box">
            <span className="price">$139.99</span>
          </div>
          <div className="btn">ADD TO CART</div>
        </div>
      </div>

      <div className="card">
        <div className="top" style={{ background: "#111c2f" }}>
          <img src="pics/max.png" className="shoe" alt="shoe" />
        </div>
        <img src="pics/pick.png" className="pick" alt="color picks" />
        <div className="content">
          <div className="subtitle">WOMEN SHOES</div>
          <div className="title">Nike Air Max 270</div>
          <div className="price-box">
            <span className="price">$139.99</span>
          </div>
          <div className="btn">ADD TO CART</div>
          <img
            src="pics/heart.png"
            className="heart"
            style={{
              position: "relative",
              width: "28px",
              marginLeft: "auto",
              marginTop: "6px",
            }}
            alt="heart"
          />
        </div>
      </div>

      <div className="card dark">
        <div className="top dark-bg">
          <img src="pics/max.png" className="shoe" alt="shoe" />
          <img src="pics/heart.png" className="heart" alt="heart" />
        </div>
        <img src="pics/pick.png" className="pick" alt="color picks" />
        <div className="content">
          <div className="title">Nike Air Max 270</div>
          <div className="subtitle">WOMEN SHOES</div>
          <div className="price-box">
            <span className="price">$139.99</span>
            <span className="old-price">$169.99</span>
          </div>
        </div>
        <div className="bottom-bar">
          <div className="qty-controls">
            <div className="circle-dark circle-btn">-</div>
            <span style={{ color: "#fff" }}>1</span>
            <div className="circle-dark circle-btn">+</div>
          </div>
        </div>
      </div>

      <div className="card dark">
        <div className="top" style={{ background: "#0b111e" }}>
          <div className="badge">10% OFF</div>
          <img src="pics/max.png" className="shoe" alt="shoe" />
        </div>
        <img src="pics/pick.png" className="pick" alt="color picks" />
        <div className="content">
          <div className="subtitle">WOMEN SHOES</div>
          <div className="title">Nike Air Max 270</div>
          <div className="price-box">
            <span className="price">$139.99</span>
          </div>
        </div>
        <div className="bottom-bar">
          <div className="qty-controls">
            <div className="circle-dark circle-btn">-</div>
            <span style={{ color: "#fff" }}>1</span>
            <div className="circle-dark circle-btn">+</div>
          </div>
          <img src="pics/heart.png" style={{ width: "32px" }} alt="heart" />
        </div>
      </div>

      <div className="card">
        <div className="top" style={{ background: "#ffffff" }}>
          <img src="pics/max.png" className="shoe" alt="shoe" />
        </div>
        <img src="pics/pick.png" className="pick" alt="color picks" />
        <div className="content">
          <div className="subtitle">WOMEN SHOES</div>
          <div className="title">Nike Air Max 270</div>
          <div className="price-box">
            <span className="price">$139.99</span>
          </div>
          <div className="btn">ADD TO CART</div>
        </div>
      </div>
    </div>
  );
}