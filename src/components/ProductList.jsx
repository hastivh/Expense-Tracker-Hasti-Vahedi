import React from 'react';
import ProductCard from './ProductCard';

function ProductList() {
    const products = [
        { id: 1, name: "Laptop", price: 1000, description: "A high-performance laptop." },
        { id: 2, name: "Phone", price: 500, description: "A smart phone with great camera." },
        { id: 3, name: "Headphones", price: 100, description: "Noise-cancelling headphones." }
    ];

    return (
        <div className="flex flex-wrap justify-center p-4">
            {products.map(function(product) {
                return (
                    <ProductCard 
                        key={product.id} 
                        name={product.name} 
                        price={product.price} 
                        description={product.description} 
                    />
                )
            })}
        </div>
    );
}

export default ProductList;