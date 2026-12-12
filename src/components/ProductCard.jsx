import React from 'react';

function ProductCard(props) {
    return (
        <div className="border border-gray-300 rounded-lg p-4 m-2 shadow-sm bg-white w-64">
            <h3 className="text-xl font-bold text-gray-800">{props.name}</h3>
            <p className="text-green-600 font-bold mt-1">${props.price}</p>
            <p className="text-gray-600 text-sm mt-2">{props.description}</p>
        </div>
    );
}

export default ProductCard;