import React, { useEffect, useState } from "react";
import axios from "axios";

const RealTimeAds = () => {
  const [ads, setAds] = useState([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/ads") 
      .then((res) => setAds(res.data))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    if (ads.length > 0) {
      const interval = setInterval(() => {
        setCurrent((prev) => (prev + 1) % ads.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [ads]);

  if (ads.length === 0) return null;

  return (
    <div className="w-full flex justify-center my-6">
      <a href={ads[current].link} target="_blank" rel="noopener noreferrer">
        <img
          src={ads[current].image}
          alt={ads[current].title || "Advertisement"}
          className="rounded-lg shadow-md hover:scale-105 transition-transform"
        />
      </a>
    </div>
  );
};

export default RealTimeAds;
