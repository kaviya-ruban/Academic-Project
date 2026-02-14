/* ================= This is conditonaly render the header when user loggedin ================ */

/* import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Search from './Search';
import { useDispatch, useSelector } from 'react-redux';
import { Dropdown, Image } from 'react-bootstrap';
import { logout } from '../../actions/userActions';
import { FaShoppingCart } from 'react-icons/fa';
import { addToWishlist } from "../../actions/wishlistActions";
import { toast } from "react-toastify";
import './header.css'


export default function Header() {
  const { product = {} } = useSelector((state) => state.productState);
  const { isAuthenticated, user } = useSelector((state) => state.authState);
  const { items: cartItems } = useSelector((state) => state.cartState);
  const dispatch = useDispatch();
  const navigate = useNavigate();  


  const logoutHandler = () => {
    localStorage.clear();    
  dispatch(logout); 
  navigate('/login'); 
};

  // Don't render the Header component if the user is not authenticated
  if (!isAuthenticated) {
    return null;
  }

  const handleAddToWishlist = () => {
    if (!user) {
      // User is not logged in, navigate to the login page
      navigate('/login');
      return;
    }

    // User is logged in, proceed to add item to the wishlist
    dispatch(addToWishlist(product._id));
    toast('Product Added to Wishlist!', {
      type: 'success',
      position: toast.POSITION.BOTTOM_RIGHT,
    });
  };

  return (
    <>
    <div className="offer-banner" style={{background:'black'}}>
        <p>🔥 Flat 20% OFF on Sarees | Free Shipping above ₹999 | Limited Time Offer! 🔥</p>
      </div>
    <nav className="navbar row">
      <div className="col-12 col-md-1">
        <div>        
            <Link to="/">
            <h4 className='logo-text'>Vanitha Textile</h4>              
            </Link>
        </div>       
      </div>

      <div className="col-12 col-md-4 mt-2 mt-md-0">
        <Search />
      </div>

      <div className='col-12 col-md-2 mt-2 mt-md-0' style={{ display: 'flex' }}>
        <ul style={{ display: 'flex', listStyle: 'none', padding: 0 }}>
          <li style={{ marginRight: '5px', marginTop: '15px', color: 'white' }}>
            <Link to='/'><span style={{ display: 'inline-block', padding: '5px', color: 'white' }}>Home</span></Link>
          </li>
          <li style={{ marginRight: '5px', marginTop: '15px', color: 'white' }}>
            <Link to='/men'><span style={{ display: 'inline-block', padding: '5px', color: 'white' }}>Men</span></Link>
          </li>
          <li style={{ marginRight: '5px', marginTop: '15px', color: 'white' }}>
            <Link to='/women'><span style={{ display: 'inline-block', padding: '5px', color: 'white' }}>Women</span></Link>
          </li>
          <li style={{ marginRight: '5px', marginTop: '15px', color: 'white' }}>
            <Link to='/kids'><span style={{ display: 'inline-block', padding: '5px', color: 'white' }}>Kids</span></Link>
          </li>
          <li style={{ marginRight: '5px', marginTop: '15px', color: 'white' }}>
            <Link to='/bridal'><span style={{ display: 'inline-block', padding: '5px', color: 'white' }}>Bridal</span></Link>
          </li>
          <li style={{ marginRight: '5px', marginTop: '15px', color: 'white' }}>
            <Link to='/casual'><span style={{ display: 'inline-block', padding: '5px', color: 'white' }}>Casual</span></Link>
          </li>
          <li style={{ marginRight: '5px', marginTop: '15px', color: 'white' }}>
            <Link to='/party'><span style={{ display: 'inline-block', padding: '5px', color: 'white' }}>Party</span></Link>
          </li>
        </ul>
      </div>


      <div className="col-12 col-md-4 mt-4 mt-md-0 text-center">
        <Dropdown className="d-inline">
          <Dropdown.Toggle variant="default text-white pr-5" id="dropdown-basic">           
            <span style={{ marginRight: '0px', color:'black' }}>Hello {user.name}</span>
          </Dropdown.Toggle>
          <Dropdown.Menu>
            {user.role === 'admin' && <Dropdown.Item onClick={() => navigate('admin/dashboard')} className="text-dark">Dashboard</Dropdown.Item>}
            {user.role === 'user' && <Dropdown.Item onClick={() => navigate('user/filtered-products')} className="text-dark">Products Filter</Dropdown.Item>}
            {user.role === 'user' && <Dropdown.Item onClick={() => navigate('wishlist')} className="text-dark">My WishList</Dropdown.Item>}
            <Dropdown.Item onClick={() => navigate('/myprofile')} className="text-dark">Profile</Dropdown.Item>
            <Dropdown.Item onClick={() => navigate('/orders')} className="text-dark">Orders</Dropdown.Item>
            <Dropdown.Item onClick={logoutHandler} className="text-danger">Logout</Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>

        <button
          type="button"
          id="wishlist_btn"
          disabled={!user} 
          onClick={handleAddToWishlist}
          className="btn ml-4"
        >
          <span role="img" aria-label="Heart" className="heart-icon" style={{ paddingLeft: '0px' }}>❤️</span>
          <span className="sr-only">Add to Wishlist</span>
        </button>

        <Link to="/cart">
          <span id="cart" className="ml-3" style={{ color: 'white' }}>
            <FaShoppingCart size={24} />
          </span>
        </Link>
        <span className="ml-1" id="cart_count">
          {cartItems.length}
        </span>
      </div>
    </nav>
    </>
  );
} */



  import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Search from './Search';
import { useDispatch, useSelector } from 'react-redux';
import { Dropdown, Image, Nav } from 'react-bootstrap';
import { logout } from '../../actions/userActions';
import { FaShoppingCart } from 'react-icons/fa';
import { addToWishlist } from "../../actions/wishlistActions";
import { toast } from "react-toastify";
import './header.css'

export default function Header() {
  const { product = {} } = useSelector((state) => state.productState);
  const { isAuthenticated, user } = useSelector((state) => state.authState);
  const { items: cartItems } = useSelector((state) => state.cartState);
  const dispatch = useDispatch();
  const navigate = useNavigate();  

  const logoutHandler = () => {
    localStorage.clear();    
    dispatch(logout); 
    navigate('/login'); 
  };

  // Don't render the Header component if the user is not authenticated
  if (!isAuthenticated) {
    return null;
  }

  const handleAddToWishlist = () => {
    if (!user) {
      // User is not logged in, navigate to the login page
      navigate('/login');
      return;
    }

    // User is logged in, proceed to add item to the wishlist
    dispatch(addToWishlist(product._id));
    toast('Product Added to Wishlist!', {
      type: 'success',
      position: toast.POSITION.BOTTOM_RIGHT,
    });
  };

  return (
    <>
      <div className="offer-banner" style={{background:'black'}}>
        <p>🔥 Flat 20% OFF on Sarees | Free Shipping above ₹999 | Limited Time Offer! 🔥</p>
      </div>
      
      <nav className="navbar row">
        <div className="col-12 col-md-2 col-lg-2">
          <Link to="/">
            <h4 className='logo-text'>Vanitha Textile</h4>              
          </Link>
        </div>

        <div className="col-12 col-md-5 col-lg-4 mt-2 mt-md-0">
          <Search />
        </div>

        {/* Updated Navigation Menu */}
        <div className='col-12 col-md-5 col-lg-6 mt-2 mt-md-0'>
          <div className="nav-menu-container">
            <ul className="nav-menu">
              <li>
                <Link to='/'><span>Home</span></Link>
              </li>
              <li>
                <Link to='/men'><span>Men</span></Link>
              </li>
              <li>
                <Link to='/women'><span>Women</span></Link>
              </li>
              <li>
                <Link to='/kids'><span>Kids</span></Link>
              </li>
              <li>
                <Link to='/bridal'><span>Bridal</span></Link>
              </li>
              <li>
                <Link to='/casual'><span>Casual</span></Link>
              </li>
              <li>
                <Link to='/party'><span>Party</span></Link>
              </li>
            </ul>
          </div>

          <div className="user-actions">
            <Dropdown className="d-inline">
              <Dropdown.Toggle variant="default text-white pr-5" id="dropdown-basic">
                <span style={{ marginRight: '0px', color:'black' }}>Hello {user.name}</span>
              </Dropdown.Toggle>
              <Dropdown.Menu>
                {user.role === 'admin' && <Dropdown.Item onClick={() => navigate('admin/dashboard')} className="text-dark">Dashboard</Dropdown.Item>}
                {user.role === 'user' && <Dropdown.Item onClick={() => navigate('user/filtered-products')} className="text-dark">Products Filter</Dropdown.Item>}
                {user.role === 'user' && <Dropdown.Item onClick={() => navigate('wishlist')} className="text-dark">My WishList</Dropdown.Item>}
                <Dropdown.Item onClick={() => navigate('/myprofile')} className="text-dark">Profile</Dropdown.Item>
                <Dropdown.Item onClick={() => navigate('/orders')} className="text-dark">Orders</Dropdown.Item>
                <Dropdown.Item onClick={logoutHandler} className="text-danger">Logout</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>

            <button
              type="button"
              id="wishlist_btn"
              disabled={!user} 
              onClick={handleAddToWishlist}
              className="btn ml-4"
            >
              <span role="img" aria-label="Heart" className="heart-icon" style={{ paddingLeft: '0px' }}>❤️</span>
              <span className="sr-only">Add to Wishlist</span>
            </button>

            <Link to="/cart" className="cart-link">
              <span id="cart" className="ml-3">
                <FaShoppingCart size={24} />
              </span>
              <span className="ml-1" id="cart_count">
                {cartItems.length}
              </span>
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}


   