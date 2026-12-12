import React, { useState, useEffect } from 'react';

function ImageGallery() {
          const allImages = [
        { id: 1, url: "https://www.gfxdownload.ir/uploads/posts/2023-09/nature.jpg", author: "Nature" },
        { id: 2, url: "https://cdn.alibaba.ir/ostorage/alibaba-mag/wp-content/uploads/sights-of-tehran.jpg", author: "City" },
        { id: 3, url: "https://pikfree.ir/wp-content/uploads/edd/2024/10/autumn-alley-beauty-world-carpathians-ukraine-euro-Top.jpg", author: "Forest" },
        { id: 4, url: "https://store.snapptrip.com/wp-content/2026/06/%D8%B3%D8%A7%D8%AD%D9%84-%D9%87%D9%86%DA%AF%D8%A7%D9%85.jpg", author: "Beach" },
        { id: 5, url: "https://tehransuite.com/wp-content/uploads/2017/03/%D8%AF%D9%85%D8%A7%D9%88%D9%86%D8%AF-3.jpg", author: "Mountain" },
        { id: 6, url: "https://nama.design/wp-content/uploads/2025/10/%D9%86%D9%85%D8%A7%DB%8C-%D9%85%DB%8C%D9%86%DB%8C%D9%85%D8%A7%D9%84-683x1024.jpg", author: "Building" },
        { id: 7, url: "https://artwave.ir/wp-content/uploads/2026/02/Untitled-1-146.jpg", author: "Flower" },
        { id: 8, url: "https://cdn.nody.ir/files/2024/12/27/nody-%D8%AF%D8%A7%D9%86%D9%84%D9%88%D8%AF-%D8%B9%DA%A9%D8%B3-%DA%AF%D8%B1%D8%A8%D9%87-%D8%B3%DB%8C%D8%A7%D9%87-%D8%A8%D8%B1%D8%A7%DB%8C-%D9%BE%D8%B1%D9%88%D9%81%D8%A7%DB%8C%D9%84-%D8%A8%D8%A7-%DA%A9%DB%8C%D9%81%DB%8C%D8%AA-%D8%A8%D8%A7%D9%84%D8%A7-1735329146.jpg", author: "Animal" },
    ];

    const [images, setImages] = useState([]);
    const [count, setCount] = useState(3);

    useEffect(() => {
        setImages(allImages.slice(0, count));
    }, [count]);

    const loadMore = () => {
        setCount(count + 3);
    };

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Image Gallery</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {images.map(function(image) {
                    return (
                        <div key={image.id} className="border rounded overflow-hidden shadow p-4 bg-gray-50 flex flex-col items-center justify-center">
                            <img 
                                src={image.url} 
                                alt={image.author} 
                                className="w-32 h-32 object-contain mb-2"
                            />
                            <div className="text-sm font-bold text-gray-600">
                                {image.author}
                            </div>
                        </div>
                    )
                })}
            </div>

            {count < allImages.length && (
                <div className="text-center">
                    <button 
                        onClick={loadMore} 
                        className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
                    >
                        Load More Images
                    </button>
                </div>
            )}
        </div>
    );
}

export default ImageGallery;