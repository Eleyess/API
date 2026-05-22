import React, { useEffect, useState } from "react";
import axios from "axios";

const UserList = () => {
  // State pour stocker les utilisateurs
  const [listOfUser, setListOfUser] = useState([]);

  // useEffect pour récupérer les données
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div className="container">
      <h1>Liste des utilisateurs</h1>

      <div className="users">
        {listOfUser.map((user) => (
          <div className="card" key={user.id}>
            <h2>{user.name}</h2>
            <p>Email : {user.email}</p>
            <p>Ville : {user.address.city}</p>
            <p>Téléphone : {user.phone}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;