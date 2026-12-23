import React from "react";
import "./App.css";

// Reusable Card Component
function Card({ name, role, description, image }) {
  return (
    <div className="card">
      <img src={image} alt={name} />

      <h2>{name}</h2>
      <h4>{role}</h4>
      <p>{description}</p>
    </div>
  );
}

// Array of Objects
function App() {
  const users = [
    {
      id: 1,
      name: "Solar System",
      image: "/public/card 1.jpg",
    },
    {
      id: 2,
      name: "Dam",
      image: "/public/card 2.jpg",
    },
    {
      id: 3,
      name: "Mountains",
      image: "/public/card 3.jpg",
    },
    {
      id: 4,
      name: "Rainforest",
      image: "/public/card 4.jpg",
    },
    {
      id: 5,
      name: "River",
      image: "/public/card 5.jpg", 
    },
    {
      id: 6,  
      name: "Sea",
      image: "/public/card 6.jpg",
    },
    {
      id: 7,
      name: "Volcano",
      image: "/public/card 7.jpg", 
    },
    {
      id: 8,
      name: "Waterfall",
      image: "/public/card 8.jpg",
    },
    {
      id: 9,
      name: "Desert",
      image: "/public/card 9.jpg",
    },
  ];

  return (
    <div className="container">
      <h1>All the cards are here.</h1>

      <div className="card-container">
        {users.map((user) => (
          <Card
            key={user.id}
            name={user.name}
            role={user.role}
            description={user.description}
            image={user.image}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
