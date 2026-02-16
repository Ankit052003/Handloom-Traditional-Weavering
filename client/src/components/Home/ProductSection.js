import React from 'react';

import ProductCard from './ProductCard';
import './ProductSection.css';

import sareeImg from '../../assets/products/saree.jpg';
import shirtImg from '../../assets/products/shirt.jpg';
import kurtaImg from '../../assets/products/kurta.jpg';
import dupattaImg from '../../assets/products/dupatta.jpg';
import floralImg from '../../assets/products/floral.jpg';
import paintingImg from '../../assets/products/painting.jpg';
import kashmirImg from '../../assets/kashmir.jpg';
import rajasthanImg from '../../assets/rajasthan.jpg';


const products = [
  {
    title: 'Sambalpuri Cotton Saree',
    img: sareeImg,
    sale: '35% Sale',
    oldPrice: '9261',
    price: '6020',
    description: 'Handwoven Sambalpuri saree, known for its unique patterns and vibrant colors.'
  },
  {
    title: 'Black Nuapatna Cotton Saree',
    img: shirtImg,
    sale: '35% Sale',
    oldPrice: '8670',
    price: '5646',
    description: 'Classic Nuapatna saree with intricate motifs, perfect for festive occasions.'
  },
  {
    title: 'New Modern Design Sambalpuri Cotton Saree',
    img: kurtaImg,
    sale: '35% Sale',
    oldPrice: '5670',
    price: '3686',
    description: 'A modern take on traditional Sambalpuri weaving, stylish and comfortable.'
  },
  {
    title: 'Padma Mayuri Sambalpuri Cotton Saree',
    img: dupattaImg,
    sale: '35% Sale',
    oldPrice: '13322',
    price: '8659',
    description: 'Elegant Padma Mayuri saree, a symbol of Odisha’s rich textile heritage.'
  },
  {
    title: 'Padma Mayuri Sambalpuri Cotton Saree',
    img: floralImg,
    sale: '35% Sale',
    oldPrice: '13986',
    price: '9091',
    description: 'Floral design Sambalpuri saree, blending tradition with contemporary style.'
  },
  {
    title: 'Padma Mayuri Sambalpuri Cotton Saree',
    img: paintingImg,
    sale: '35% Sale',
    oldPrice: '13986',
    price: '9091',
    description: 'Hand-painted Sambalpuri saree, each piece is a work of art.'
  },
  // New products
  {
    title: 'Kashmir Pashmina Shawl',
    img: kashmirImg,
    sale: '20% Sale',
    oldPrice: '15000',
    price: '12000',
    description: 'Luxurious handwoven Pashmina shawl from Kashmir, renowned for its warmth and softness.'
  },
  {
    title: 'Rajasthan Bandhani Dupatta',
    img: rajasthanImg,
    sale: '25% Sale',
    oldPrice: '4000',
    price: '3000',
    description: 'Vibrant Bandhani dupatta from Rajasthan, featuring traditional tie-dye patterns.'
  },
  
];

const ProductSection = () => (
  <section className="product-section">
    <div className="container">
      <h2 className="product-section-title">Our Featured Products</h2>
      <div className="product-cards-grid">
        {products.map((product, idx) => (
          <ProductCard product={product} key={product.title + idx} />
        ))}
      </div>
    </div>
  </section>
);

export default React.memo(ProductSection);
