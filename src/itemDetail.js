import React, { useState, useEffect } from 'react';
import './App.css';
import { useParams } from 'react-router';

export default function Item() {
  const { id } = useParams();
  useEffect(() => {
    fetchItem();
  }, [id]);
  const [item, setItem] = useState({});
  const fetchItem = async () => {
    const fetchItem = await fetch(`https://fakestoreapi.com/products/${id}`);
    const item = await fetchItem.json();
    setItem(item);
  };
  return (
    <div className="singleItem">
      <h1>{item.title}</h1>
      <div className="singleThumb">
        <img src={item.image} alt={item.title} />
        <span>${item.price}</span>
      </div>
      <section>{item.description}</section>
    </div>
  );
}
