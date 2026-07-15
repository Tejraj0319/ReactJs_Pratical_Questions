import { useState } from "react";

function StarRating() {
  const [rating, setRating] = useState(0)
  return (
    <div>
      {
        [1, 2, 3, 4, 5].map((i) => (
          <span key={i}
            onClick={() => setRating(i)}
            style={{
              fontSize: "40px",
              cursor: "pointer",
              color: i <= rating ? "gold" : "gray"
            }}
          >
            ★
          </span>
        ))
      }
      <h3>Rating: {rating}</h3>
    </div>
  );
}

export default StarRating;