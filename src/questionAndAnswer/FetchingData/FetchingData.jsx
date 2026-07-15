import React, { useState, useEffect } from "react";
import "./FetchingData.css";

const FetchingData = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setFilteredUsers(data);
      })
      .catch((error) => console.log(error));
  }, []);

  const handleSearch = () => {
    if (search.trim() === "") {
      setFilteredUsers(users);
      return;
    }
    const result = users.filter((user) =>
      user.address.street.toLowerCase().includes(search.toLowerCase()),
    );
    setFilteredUsers(result);
  };

  return (
    <div className="container">
      <h2>Fetch Data</h2>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search street..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      <div className="users-container">
        {filteredUsers.map((user) => (
          <div className="card" key={user.id}>
            <h3>{user.name}</h3>

            <p>
              <strong>Street:</strong> {user.address.street}
            </p>

            <p>
              <strong>City:</strong> {user.address.city}
            </p>

            <p>
              <strong>Email:</strong> {user.email}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FetchingData;
