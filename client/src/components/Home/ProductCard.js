import React from 'react';
import './ProductCard.css';


const ProductCard = ({ product }) => {
  return (
    <div className="product-card-modern">
      {product.sale && (
        <div className="product-sale-badge">{product.sale}</div>
      )}
      <div className="product-card-img-wrap">
        <img src={product.img} alt={product.title} loading="lazy" />
      </div>
      <div className="product-card-content">
        <h3 className="product-card-title">{product.title}</h3>
        <p className="product-card-description">{product.description}</p>
        <div className="product-card-pricing">
          {product.oldPrice && (
            <span className="product-card-oldprice">₹{product.oldPrice}</span>
          )}
          <span className="product-card-price">₹{product.price}</span>
        </div>
        <div className="product-card-actions">
          <button className="product-card-quickview">Read More</button>
        </div>
      </div>
    </div>
  );
};

export default React.memo(ProductCard);
