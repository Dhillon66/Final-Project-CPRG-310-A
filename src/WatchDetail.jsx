import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import './WatchDetail.css';

function WatchDetail() {
  const { id } = useParams();
  const [watch, setWatch] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:1337/api/books/${id}?populate=*`)
      .then(res => {
        setWatch(res.data.data.attributes);
      })
      .catch(err => {
        console.error('Failed to fetch watch detail', err);
      });
  }, [id]);

  if (!watch) return <div className="watch-detail">Loading...</div>;

  return (
    <div className="watch-detail">
      <img src={watch.images_links} alt={watch.title} className="detail-image" />
      <div className="detail-info">
        <h1>{watch.title}</h1>
        <p><strong>Brand:</strong> {watch.brandname}</p>
        <p><strong>Price:</strong> ₹{watch.prices}</p>
        <p><strong>Discount:</strong> {watch.offers}</p>
        <p><strong>Gender:</strong> {watch.Gender}</p>
        <p><strong>Type:</strong> {watch.Type}</p>
        <p className="description">This elegant timepiece is part of our premium collection. Its sophisticated design and quality craftsmanship make it a perfect companion for any occasion.</p>
      </div>
    </div>
  );
}

export default WatchDetail;
