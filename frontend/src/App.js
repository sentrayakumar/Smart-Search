import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState([]);

  // பயனர் டைப் செய்யும்போதே API-யிடம் இருந்து தரவுகளைப் பெறுதல்
  useEffect(() => {
    const fetchProducts = async () => {
      if (query.length > 1) { // 2 எழுத்துக்களுக்கு மேல் டைப் செய்தால் தேடும்
        try {
          const response = await axios.get(`http://127.0.0.1:8000/api/search/?q=${query}`);
          setProducts(response.data);
        } catch (error) {
          console.error("Search error", error);
        }
      } else {
        setProducts([]);
      }
    };

    fetchProducts();
  }, [query]);

  return (
    <div style={{ padding: '50px', fontFamily: 'Segoe UI', backgroundColor: '#f4f7f6', minHeight: '100vh' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', color: '#2c3e50' }}>Vetri Store - Smart Search</h2>

        <input
          type="text"
          placeholder="Search products (e.g., iPhone, Sony...)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            width: '100%',
            padding: '15px',
            borderRadius: '25px',
            border: '1px solid #ddd',
            fontSize: '16px',
            boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
            outline: 'none'
          }}
        />

        <div style={{ marginTop: '20px' }}>
          {products.map((item, index) => (
            <div key={index} style={{
              backgroundColor: 'white',
              padding: '15px',
              borderRadius: '10px',
              marginBottom: '10px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
            }}>
              <div>
                <strong style={{ fontSize: '18px' }}>{item.name}</strong>
                <p style={{ margin: '5px 0 0', color: '#7f8c8d', fontSize: '14px' }}>Category: {item.category}</p>
              </div>
              <span style={{ color: '#27ae60', fontWeight: 'bold', fontSize: '18px' }}>₹{item.price}</span>
            </div>
          ))}

          {query.length > 1 && products.length === 0 && (
            <p style={{ textAlign: 'center', color: '#95a5a6' }}>No products found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;