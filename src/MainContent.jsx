

	import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './MainContent.css';

function MainContent() {
  const [cards, setCards] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:1337/api/books?populate=*&pagination[limit]=100')
      .then(res => {
        setCards(res.data.data);
		console.log(res.data.data);
      })
      .catch(err => {
        console.error('Failed to fetch data', err);
      });
  }, []);


  return (
    <div>
    <div className="card-container">
      {cards.map(card => (
        <div className="card" key={card.id}>
          <h2>{card.title}</h2>
          <p>Brand:{card.brandname}</p>
		  <p>Price:₹{card.prices}</p>
		  <p>Discount:{card.offers}</p>
		  <p>
		  {card.images_links ? (
            <img
              src={`${card.images_links}`}
              alt={card.title}
                className="card-image"
              
            />
          ) : (
            <p>No image available</p>
          )}
		  </p>
		  <p>Gender:{card.Gender}</p>
		  <p>Type:{card.Type}</p>
        </div>
      ))}
    </div>
  
      </div>
  );
}

export default MainContent;