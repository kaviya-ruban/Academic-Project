import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Example ads
import ad1 from "../../images/ad1.jpg";
import ad2 from "../../images/ad2.jpg";
import ad3 from "../../images/ad3.jpg";

export default function AdPage() {
  const navigate = useNavigate();
  const [timer, setTimer] = useState(10); 

  useEffect(() => {
    if (timer === 0) {
      navigate("/"); 
    }
    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer, navigate]);

  const settings = {
    dots: true,
    infinite: true,
    speed: 100,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 450,
    arrows: false,
  };

  const ads = [ad1, ad2, ad3];

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>Sponsored Ads</h2>
      <Slider {...settings}>
        {ads.map((img, index) => (
          <div key={index}>
            <img
              src={img}
              alt={`Ad ${index + 1}`}
              style={{ width: "100%", maxHeight: "500px", borderRadius: "10px" }}
            />
          </div>
        ))}
      </Slider>

      <button
        onClick={() => navigate("/")}
        className="btn btn-primary mt-3"
      >
        Skip Ad ({timer})
      </button>
    </div>
  );
}
