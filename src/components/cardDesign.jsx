import React from "react";
import "./CardDesign.css";

const cards = [
  { id: 1, color: "#ffb300" },
  { id: 2, color: "#e91e63" },
  { id: 3, color: "#c400ff" },
];

function CardDesign() {
  return (
    <div className="container">
      {cards.map((card) => (
        <div className="card" key={card.id}>
          <div
            className="top-section"
            style={{ backgroundColor: card.color }}
          >
            <h1>{card.id}</h1>
          </div>

          <div className="content">
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit,
              sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>

            <button
              className="btn"
              style={{ backgroundColor: card.color }}
            >
              Read More
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default CardDesign;