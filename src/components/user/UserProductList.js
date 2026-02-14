/* import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
//import UserSidebar from '../../components/user/UserSidebar'

const UserProductList = () => {
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sizes, setSizes] = useState([]);
  const [color, setColor] = useState('');

  const handleFilterSubmit = async () => {
    try {
      const response = await axios.get('/api/v1/filter-products', {
        params: {
          minPrice,
          maxPrice,
          sizes: sizes.join(','), // Convert array to comma-separated string
          color,
        },
      });

      setFilteredProducts(response.data.data);
    } catch (error) {
      console.error('Error fetching filtered products:', error);
    }
  };

  useEffect(() => {
    // Initial fetch or any other logic
    handleFilterSubmit();
  }, []);  

  return (
    <div className="container-fluid" style={{paddingTop:'20px'}}>
      <div className="row">
        
        <div className="col-lg-3 mb-4">
          <div className="" style={{ paddingTop: '20px', paddingBottom: '20px', background:'grey', height:'100%', paddingLeft:'30px', color:'white  ' }}>
            
            <label>
              Min Price:
              <input type="text" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
            </label>

            <label>
              Max Price:
              <input type="text" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
            </label>

            <label>
              Slelect Sizes:
              <input type="text" value={sizes} onChange={(e) => setSizes(e.target.value.split(','))} />
            </label>

            <label>
              Slelect Color:
              <input type="text" value={color} onChange={(e) => setColor(e.target.value)} />
            </label>
            <button onClick={handleFilterSubmit}>Submit</button>
          </div>
        </div>

        
        <div className="col-lg-9">
          <div className="row">
            {filteredProducts.map((product) => (
              <div key={product._id} className='col-lg-4 mb-2'>
                
                <div className='container-fluid pt-lg-0 pt-5 mt-lg-0 mt-5 mt-lg-0'>
                  <div className='border rounded shadow' style={{width:'270px'}}>
                    <div className='d-flex'>
                      {product.images.length > 0 && (
                        <img
                          className="img-fluid rounded-start" style={{ height: "250px", width: '120px' }}
                          src={product.images[0].image}
                          alt={product.name}
                        />
                      )}

                      <div className="mt-3 text-center" style={{ paddingTop: '0px', marginLeft: '15px' }}>
                        <h5 className="mb-2">
                          <Link to={`/product/${product._id}`}>{product.name}</Link>
                        </h5>
                        <div className="ratings">
                          <div className="rating-outer">
                            <div
                              className="rating-inner"
                              style={{ width: `${(product.ratings / 5) * 100}%` }}
                            ></div>
                          </div>
                          <span id="no_of_reviews" className="ms-1">
                            ({product.numOfReviews} Reviews)
                          </span>
                        </div>
                        <p className="price">
                          {product.offerPrice && (
                            <>
                              {product.offerPrice > 0 && (
                                <span className="old-price">₹{product.price}</span>
                              )}
                              <span className="offer-price"> Offer: ₹{product.offerPrice}</span>
                            </>
                          )}
                          {product.offerPrice === 0 && <span className="price">₹{product.price}</span>}
                        </p>

                        <div style={{ paddingTop: '50px' }}>
                          <Link
                            to={`/product/${product._id}`}
                            id="view_btn"
                            className="btn btn-outline-primary"
                          >
                            View
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProductList; */


import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const UserProductList = () => {
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sizes, setSizes] = useState([]);
  const [color, setColor] = useState('');

  const handleFilterSubmit = async () => {
    try {
      const response = await axios.get('/api/v1/filter-products', {
        params: {
          minPrice,
          maxPrice,
          sizes: sizes.join(','), // Convert array to comma-separated string
          color,
        },
      });

      setFilteredProducts(response.data.data);
    } catch (error) {
      console.error('Error fetching filtered products:', error);
    }
  };

  useEffect(() => {
    // Initial fetch or any other logic
    handleFilterSubmit();
  }, [minPrice, maxPrice, sizes, color]); // Trigger filter on changes to filter parameters

  return (
    <div className="container-fluid" style={{ paddingTop: '20px' }}>
      <div className="row">
        {/* Left side: Filters */}
        <div className="col-lg-3 mb-4">
          <div className="" style={{ paddingTop: '20px', paddingBottom: '20px', background: 'grey', height: '100%', paddingLeft: '30px', color: 'white  ' }}>
            {/* Filter input fields */}
            <h4> Filterbar</h4>
            <label>
              Min Price:
              <input type="text" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
            </label>

            <label>
              Max Price:
              <input type="text" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
            </label>

            {/* <label>
              Select Sizes:
              <input type="text" value={sizes} onChange={(e) => setSizes(e.target.value.split(','))} />
            </label> */}

            <div>
              <label>Select Sizes:</label>
              <div>
                <label>
                  <input
                    type="radio"
                    name="size"
                    value="1-3"
                    checked={sizes.includes('1-3')}
                    onChange={() => setSizes(['1-3'])}
                  />
                  1-3yrs
                </label>

                <label>
                  <input
                    type="radio"
                    name="size"
                    value="3-6"
                    checked={sizes.includes('3-6')}
                    onChange={() => setSizes(['3-6'])}
                  />
                  3-6yrs
                </label>

                <label>
                  <input
                    type="radio"
                    name="size"
                    value="6-12"
                    checked={sizes.includes('6-12')}
                    onChange={() => setSizes(['6-12'])}
                  />
                  6-12yrs
                </label>
              </div>
            </div>

            {/* <div>
              <label>Select Sizes:</label>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {['1-3', '3-6', '6-12'].map(size => (
                  <label key={size} style={{ marginTop: '8px' }}>
                    <input
                      type="radio"
                      name="size"
                      value={size}
                      checked={sizes.includes(size)}
                      onChange={() => setSizes(prevSizes => prevSizes.includes(size) ? prevSizes.filter(s => s !== size) : [...prevSizes, size])}
                    />
                    {size}yrs
                  </label>
                ))}
              </div>
            </div> */}

            <label>
              Select Color:
              <input type="text" value={color} onChange={(e) => setColor(e.target.value)} />
            </label>
          </div>
        </div>

        {/* Right side: Product list */}
        <div className="col-lg-9 col-md-12">
          <div className="row">
            {filteredProducts.map((product) => (
              <div key={product._id} className='col-lg-4 mb-2 '>
                {/* ... (existing product card code) */}
                <div className='container-fluid pt-lg-0 pt-5 mt-lg-0 mt-5 mt-lg-0'>
                  <div className='border rounded shadow' style={{ width: '270px' }}>
                    <div className='d-flex'>
                      {product.images.length > 0 && (
                        <img
                          className="img-fluid rounded-start" style={{ height: "250px", width: '120px' }}
                          src={product.images[0].image}
                          alt={product.name}
                        />
                      )}

                      <div className="mt-3 text-center" style={{ paddingTop: '0px', marginLeft: '15px' }}>
                        <h5 className="mb-2">
                          <Link to={`/product/${product._id}`}>{product.name}</Link>
                        </h5>
                        <div className="ratings">
                          <div className="rating-outer">
                            <div
                              className="rating-inner"
                              style={{ width: `${(product.ratings / 5) * 100}%` }}
                            ></div>
                          </div>
                          <span id="no_of_reviews" className="ms-1">
                            ({product.numOfReviews} Reviews)
                          </span>
                        </div>
                        {/* <p className="price">
                          {product.offerPrice && (
                            <>
                              {product.offerPrice > 0 && (
                                <span className="old-price">₹{product.price}</span>
                              )}
                              <span className="offer-price"> Offer: ₹{product.offerPrice}</span>
                            </>
                          )}
                          {product.offerPrice === 0 && <span className="price">₹{product.price}</span>}
                        </p> */}

                        <p className="price">
                          {product.offerPrice > 0 && (
                            <>
                              <span className="old-price">₹{product.price}</span>
                              <span className="offer-price"> Offer Price: ₹{product.offerPrice}</span>
                            </>
                          )}
                          {!product.offerPrice && <span className="price">₹{product.price}</span>}
                        </p>

                        <div style={{ paddingTop: '50px' }}>
                          <Link
                            to={`/product/${product._id}`}
                            id="view_btn"
                            className="btn btn-outline-primary"
                          >
                            View
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProductList;



