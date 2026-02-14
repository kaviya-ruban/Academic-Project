import React from 'react';
import { FaEnvelope, FaPhone, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer" style={{backgroundColor:'black', color:'white', paddingTop:'10px'}}>
      <div className="container">
        <div className="row">
          {/* Contact Info */}
          <div className="col-md-4">
            <h5>Contact Info</h5>
            <p>Vanitha Textiles</p>
            <p>248, Main Road,</p>
            <p>Bhavani-638 301.</p>
            <p>Erode Dist. Tamil Nadu,</p>
            <p><FaEnvelope /> vanithatex84@gmail.com </p>
            <p><FaPhone />  +91 9171407570</p>
            <p><FaWhatsapp />  +91 9171407570</p>
          </div>

          {/* Policy Info */}
          <div className="col-md-4" style={{paddingTop:50}}>
            <h5>Policy Info</h5>
            <ul>
              <li><a href="/privacy-policy">Privacy Policy</a></li>
              <li><a href="/terms-and-conditions">Terms of Service</a></li>
              <li><a href="/refund-policy">Refund Policy</a></li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div className="col-md-4" style={{paddingTop:50}}>
            <h5>Subscribe to Our Newsletter</h5>
            <form>
              <input type="email" placeholder="Enter your email" />
              <button type="submit" style={{marginLeft:'10px'}}>Subscribe</button>
            </form>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
