// Wishlist.js

import React, { Fragment, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
//import { Link } from "react-router-dom";
import { fetchWishlist, removeFromWishlist } from "../../actions/wishlistActions";
import { clearWishlist, clearWishlistItemRemoved } from "../../slices/wishlistSlice";
import Loader from '../layouts/Loader';
import { MDBDataTable } from 'mdbreact';
import { toast } from 'react-toastify';

const Wishlist = (userId) => {
  //const { user } = useSelector(state => state.authState);
  const { wishlistItems = [], loading, error, isWishlistItemRemoved } = useSelector(state => state.wishlistState);
  const dispatch = useDispatch();

  console.log(userId)
  const setWishlistItems = () => {
    const data = {
      columns: [
        {
          label: 'ID',
          field: 'id',
          sort: 'asc'
        },
        {
          label: 'Name',
          field: 'name',
          sort: 'asc'
        },
        {
          label: 'Price',
          field: 'price',
          sort: 'asc'
        },
        {
          label: 'Actions',
          field: 'actions',
          sort: 'asc'
        }
      ],
      rows: []
    };
    console.log(data)
    wishlistItems.forEach(item => {
      data.rows.push({
        id: item._id,
        name: item.name,
        price: `$${item.price}`,
        actions: (
          <Fragment>
            {/* <Link to={`/product/${item._id}`} className="btn btn-primary"><i className="fa fa-eye"></i></Link> */}            
            <button onClick={() => removeFromWishlistHandler(item._id)} className="btn btn-danger py-1 px-2 ml-2">
              <i className="fa fa-trash"></i>
            </button>
          </Fragment>
        )
      });
    });

    return data;
  };

  const removeFromWishlistHandler = (itemId) => {
    dispatch(removeFromWishlist(itemId));
  };

  useEffect(() => {
    if (error) {
      toast(error, {
        position: toast.POSITION.BOTTOM_RIGHT,
        type: 'error',
        onOpen: () => { dispatch(clearWishlist()) }
      });
      return;
    }

    if (isWishlistItemRemoved) {
      toast('Item Removed from Wishlist Successfully!', {
        type: 'success',
        position: toast.POSITION.BOTTOM_RIGHT,
        onOpen: () => dispatch(clearWishlistItemRemoved())
      });
    }

     dispatch(fetchWishlist());
  }, [dispatch, error, isWishlistItemRemoved]);

  return (
    <div className="container">
      <h1 className="my-4">Wishlist</h1>
      {loading ? <Loader /> :
        <MDBDataTable
          data={setWishlistItems()}
          bordered
          striped
          hover
          className="px-3"
        />
      }
    </div>
  );
  
  
};

export default Wishlist;

/* import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchWishlist, removeFromWishlist } from "../../actions/wishlistActions";
import { clearWishlist, clearWishlistItemRemoved } from "../../slices/wishlistSlice";
import Loader from '../layouts/Loader';
import { toast } from 'react-toastify';

const Wishlist = (id) => {
  const { user } = useSelector(state => state.authState);
  const { wishlistItems = [], loading, error, isWishlistItemRemoved } = useSelector(state => state.wishlistState);
  const dispatch = useDispatch();

  console.log(user._id)
  const removeFromWishlistHandler = (itemId) => {
    dispatch(removeFromWishlist(itemId));
  };

  useEffect(() => {
    if (error) {
      toast(error, {
        position: toast.POSITION.BOTTOM_RIGHT,
        type: 'error',
        onOpen: () => { dispatch(clearWishlist()) }
      });
      return;
    }

    if (isWishlistItemRemoved) {
      toast('Item Removed from Wishlist Successfully!', {
        type: 'success',
        position: toast.POSITION.BOTTOM_RIGHT,
        onOpen: () => dispatch(clearWishlistItemRemoved())
      });
    }

     if (id && typeof id === 'string') {
      dispatch(fetchWishlist());
    } 
    
    //dispatch(fetchWishlist());
  }, [dispatch, error, isWishlistItemRemoved]);

  return (
    <div className="container">
      <h1 className="my-4">Wishlist</h1>
      {loading ? (
        <Loader />
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : wishlistItems.length === 0 ? (
        <p>Your wishlist is empty.</p>
      ) : (
        <div>
          <h2>Wishlist Items</h2>
          <ul>
            {wishlistItems.map(item => (
              <li key={item._id}>
                {item.name} - ${item.price}
                <button onClick={() => removeFromWishlistHandler(item._id)}>Remove</button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Wishlist; */

// Wishlist.js

/* import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';


const Wishlist = () => {
  const { user } = useSelector(state => state.authState);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  


console.log(user)
  useEffect(() => {
    const fetchWishlist = async () => {      
      try {  

        const _id = user._id;
        const response = await axios.get(`/api/v1/wishlist/${_id}`);
        
        if (Array.isArray(response.data)) {
          setWishlist(response.data);
        } else {
          console.error('Error: Wishlist data is not an array', response.data);
        }
       // console.log(response)  // Assuming the response is an array of wishlist items
        setLoading(false);
      } catch (error) {
        console.error('Error fetching wishlist:', error);
        setLoading(false);
      }
    };

    fetchWishlist();
  }, []); // Empty dependency array means this effect runs once after the initial render

  if (loading) {
    return <p>Loading wishlist...</p>;
  }

 
  return (
    <div>
    <h2>My Wishlist</h2>
    <ul>
      {Array.isArray(wishlist) && wishlist.map(item => (
        <li key={item._id}>{item.name}</li>
        // Assuming each wishlist item has a unique id and a 'name' property
      ))}
    </ul>
    
  </div>
  );
};

export default Wishlist; */

/* import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { MDBDataTable } from 'mdbreact';

const Wishlist = () => {
  const { user } = useSelector(state => state.authState);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWishlist = async () => {      
      try {  
        const _id = user._id;
        const response = await axios.get(`/api/v1/wishlist/${_id}`);
        
        if (Array.isArray(response.data)) {
          setWishlist(response.data);
        } else {
          console.error('Error: Wishlist data is not an array', response.data);
        }
        
        setLoading(false);
      } catch (error) {
        console.error('Error fetching wishlist:', error);
        setLoading(false);
      }
    };

    fetchWishlist();
  }, [user]); // Include 'user' in the dependency array to re-fetch wishlist when user changes
  

  if (loading) {
    return <p>Loading wishlist...</p>;
  }

  const data = {
    
      columns: [
        {
          label: 'ID',
          field: '_id',
          sort: 'asc'
        },
        {
          label: 'Name',
          field: 'name',
          sort: 'asc'
        },
        {
          label: 'Price',
          field: 'price',
          sort: 'asc'
        },
        {
          label: 'Actions',
          field: 'actions',
          sort: 'asc',          
        }
      
      // Add more columns as needed
    ],
    rows: Array.isArray(wishlist) && wishlist.map(item => ({
      _id: item._id,
      name: item.name,
      price: item.price,      
      // Map other properties as needed
    })),
  };

  return (
    <div>
      <h2>My Wishlist</h2>      
      <MDBDataTable
          data={data}
          bordered
          striped
          hover
          className="px-3"
          responsive
        />        
    </div>
  );
};

export default Wishlist; */


/* import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { MDBDataTable } from 'mdbreact';

const Wishlist = () => {
  const { user } = useSelector((state) => state.authState);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const _id = user._id;
        const response = await axios.get(`/api/v1/wishlist/${_id}`);

        if (Array.isArray(response.data)) {
          setWishlist(response.data);
        } else {
          console.error('Error: Wishlist data is not an array', response.data);
        }

        setLoading(false);
      } catch (error) {
        console.error('Error fetching wishlist:', error);
        setLoading(false);
      }
    };

    fetchWishlist();
  }, [user]);

  const handleDelete = async (itemId) => {
    try {
      // Make API call to delete the item
      await axios.delete(`/api/v1/wishlist/${itemId}`);

      // Update local state to remove the deleted item
      setWishlist(prevWishlist => prevWishlist.filter(item => item._id !== itemId));
    } catch (error) {
      console.error('Error deleting wishlist item:', error);
    }
  };

  if (loading) {
    return <p>Loading wishlist...</p>;
  }

  const data = {
    columns: [
      {
        label: 'ID',
        field: '_id',
        sort: 'asc',
      },
      {
        label: 'Name',
        field: 'name',
        sort: 'asc',
      },
      {
        label: 'Price',
        field: 'price',
        sort: 'asc',
      },
      {
        label: 'Actions',
        field: 'actions',
        sort: 'asc',
        width: 100,
        'class': 'text-center',
        formatter: (cell, row) => (
          <button
            className="btn btn-danger btn-sm"
            onClick={() => handleDelete(row._id)}
          >
            Delete
          </button>
        ),
      },
    ],
    rows: Array.isArray(wishlist) && wishlist.map((item) => ({
      _id: item._id,
      name: item.name,
      price: item.price,
      // Map other properties as needed
    })),
  };

  return (
    <div>
      <h2>My Wishlist</h2>
      <MDBDataTable
        data={data}
        bordered
        striped
        hover
        className="px-3"
        
      />
    </div>
  );
};

export default Wishlist; */



