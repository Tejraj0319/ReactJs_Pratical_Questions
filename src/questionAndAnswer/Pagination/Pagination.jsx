import React, { useState, useEffect } from "react";
import "./Pagination.css"

const Pagination = () => {
  // const items = Array.from(
  //   { length: 100 },
  //   (_, index) => `Item ${index + 1}`
  // )

  const [data, setData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10;

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => setData(data));
  }, []);

  const totalPages = Math.ceil(data.length / itemsPerPage);

  const start = (currentPage - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  // const currentItems = items.slice(start, end)
  const currentItems = data.slice(start, end);

  return (
    <div className="container">
      <h2 className="heading">Pagination</h2>
      {currentItems.map((item) => (
        <div key={item.id} className="card">
          <p>{item.title}</p>
        </div>
      ))}
      <div className="pagination">
        <button
          disabled={currentPage == 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Previous
        </button>
        <span className="page-number">
          {currentPage} out of {totalPages}
        </span>
        <button
          disabled={currentPage == totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Forword
        </button>
      </div>
    </div>
  );
};

export default Pagination;
