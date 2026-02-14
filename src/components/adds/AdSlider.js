import React from "react";
import Slider from "react-slick";
import "./AdSlider.css";

// Hero banners
import hero1 from "../../images/hero1.jpg";
import hero2 from "../../images/hero2.jpg";
import hero3 from "../../images/hero3.jpg";

// Categories
import menBanner from "../../images/men.jpg";
import womenBanner from "../../images/women.jpg";
import kidsBanner from "../../images/kids.jpg";
import bridalBanner from "../../images/bridal.jpg";
import partyBanner from "../../images/party.jpg";
import casualBanner from "../../images/casual.jpg";
import ethnicBanner from "../../images/ethnic.jpg";


import About1 from "../../images/about1.jpg";
import About2 from "../../images/about2.jpg";
//import About1 from "../../images/about1.jpg";

// Sample user avatars
import user1 from "../../images/user1.jpg";
import user2 from "../../images/user2.jpg";
import user3 from "../../images/user3.jpg";

const AdSlider = () => {
  // Hero Slider Settings
  const heroSettings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    arrows: false,
    pauseOnHover: false,
  };

  // Feedback Slider Settings
  const feedbackSettings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
    responsive: [
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  const categories = [
    { img: menBanner, title: "Men's Fashion", link: "/men" },
    { img: womenBanner, title: "Women's Fashion", link: "/women" },
    { img: kidsBanner, title: "Kids' Wear", link: "/kids" },
    { img: bridalBanner, title: "Bridal Collection", link: "/bridal" },
    { img: partyBanner, title: "Party Wear", link: "/party" },
    { img: casualBanner, title: "Casual Wear", link: "/casual" },
    { img: ethnicBanner, title: "Ethnic Wear", link: "/ethnic" },
  ];

  const feedbacks = [
    { img: user1, name: "Priya Sharma", text: "Amazing quality! The fabric is soft and fits perfectly. Will definitely shop again." },
    { img: user2, name: "Rahul Verma", text: "Loved the ethnic collection. Fast delivery and excellent service." },
    { img: user3, name: "Ananya Gupta", text: "The bridal wear was stunning! Everyone complimented me. Thank you for making my day special." },
  ];

  const contentSections = [
     {
    title: "About Vanitha Textiles",
    text: "Vanitha Textiles brings you premium fabrics and handcrafted designs. Our collections are curated to offer the finest textiles for every occasion, blending tradition with modern fashion.",
    media: "/images/about1.jpg",
    mediaType: "image",
    reverse: false,
  },
    {
      title: "Our Craftsmanship",
      text: "Every piece is made with precision and care, ensuring top quality and vibrant colors that last.",
      media: {About2},
      mediaType: {About2},
      reverse: true,
    },
    {
      title: "Experience Modern Fashion",
      text: "Explore our latest collections through immersive videos and see how our textiles transform everyday fashion.",
      media: "/videos/fashion.mp4",
      mediaType: "video",
      reverse: false,
    },
  ];

  

  return (
    <div className="adslider-container">
      {/* Hero Section */}
      <div className="hero-slider">
        <Slider {...heroSettings}>
          {[hero1, hero2, hero3].map((img, i) => (
            <div key={i} className="hero-slide">
              <img src={img} alt={`Hero ${i + 1}`} className="hero-img" />
              <div className="hero-overlay">
                <h2>New Season Styles</h2>
                <p>Discover premium fashion for every occasion</p>
                {/* <a href="/collections" className="hero-btn">Shop Now →</a> */}
              </div>
            </div>
          ))}
        </Slider>
      </div>

      {/* Categories as hero-like sections */}
      {categories.map((cat, i) => (
        <div className="category-hero" key={i}>
          <img src={cat.img} alt={cat.title} className="category-hero-img" />
          <div className="category-hero-overlay">
            <h2>{cat.title}</h2>
            <a href={cat.link} className="hero-btn">Explore →</a>
          </div>
        </div>
      ))}

      {/* Content Sections */}
      {contentSections.map((section, i) => (
        <div key={i} className={`content-section ${section.reverse ? "reverse" : ""}`}>
          <div className="content-text">
            <h2>{section.title}</h2>
            <p>{section.text}</p>
          </div>
          <div className="content-media">
            {section.mediaType === "image" ? (
              <img src={section.media} alt={section.title} />
            ) : (
              <video src={section.media} controls />
            )}
          </div>
        </div>
      ))}

      {/* Customer Feedback Section */}
      <div className="feedback-section">
        <h2 className="adslider-title">💬 What Our Customers Say</h2>
        <Slider {...feedbackSettings}>
          {feedbacks.map((fb, i) => (
            <div key={i} className="feedback-card">
              <img src={fb.img} alt={fb.name} className="feedback-img" />
              <p className="feedback-text">“{fb.text}”</p>
              <h4 className="feedback-name">— {fb.name}</h4>
            </div>
          ))}
        </Slider>        
      </div>
    </div>
  );
};

export default AdSlider;




