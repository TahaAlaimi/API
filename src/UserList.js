import React, { useEffect, useState } from "react";
import axios from "axios";

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        console.log(res.data); // <= Add this for debugging
        setListOfUser(res.data);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="user-container">
      <h1>User List</h1>
      <ul>
        {listOfUser.map((user) => (
          <li key={user.id} className="user-card">
            <h2>{user.name}</h2>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>City:</strong> {user.address.city}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
