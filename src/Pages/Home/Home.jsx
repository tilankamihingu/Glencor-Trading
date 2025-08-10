import React from 'react';
import './Home.css'
import HomeHero from "../../Assets/home-hero.png";
import AboutUsOne from "../../Assets/about-us-1.png";
import AboutUsTwo from "../../Assets/about-us-2.png";
import Vission from "../../Assets/vission.png";

const Home = () => {
  return (
    <div className="page-wrapper">
        <div className="section is-home-hero">
            <div className="page-padding">
                <div className="container-large">
                    <div className="padding-section-large">
                        <div className="home-hero-component">
                            <div className="home-hero-content-wrapper">
                                <h1 className="home-hero-heading">Driven by Trade, Powered by Trust</h1>
                                <p className="home-hero-desc">From Dubai to Sri Lanka - delivering premium materials and world-class food, rooted in excellence.</p>
                                <div className="buttons-wrapper">
                                    <button className="button is-secondary">Our Products</button>
                                    <button className="button">Contact Us</button>
                                </div>
                            </div>
                            <div className="image-wrapper is-home-hero">
                                <img src={HomeHero} alt="home-hero-image" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className="section is-home-about-us">
            <div className="page-padding">
                <div className="container-large">
                    <div className="padding-section-large">
                        <div className="home-about-us-component">
                            <div className="section-heading-wrapper">
                                <div className="section-name">About Us</div>
                                <h2 className="section-heading">
                                    Two Companies, One Vision Connecting Markets with Integrity and Excellence.
                                </h2>
                            </div>
                            <div className="home-about-us-grids-wrapper">
                                <div className="home-about-us-grid">
                                    <div className="home-about-us-left">
                                        <div className="image-wrapper">
                                            <img src={AboutUsOne} alt="about-us-one" />
                                        </div>
                                    </div>
                                    <div className="home-about-us-right">
                                        <h3 className="home-about-us-right-heading">
                                            Glencor Trading (Sri Lanka)
                                        </h3>
                                        <p className="home-about-us-right-desc">
                                            Launched in 2025, Glencor Trading proudly represents Zehnab XXL Basmati Rice 1121 and exports Sri Lanka’s finest cinnamon, cloves, cardamom, and Ceylon Tea.  We connect Sri Lanka’s rich agricultural heritage with global markets, ensuring every shipment reflects our commitment to quality, authenticity, and excellence.
                                        </p>
                                        <a href="">learn more</a>
                                    </div>
                                </div>
                                <div className="home-about-us-grid is-fliped">
                                    <div className="home-about-us-right is-fliped">
                                        <h3 className="home-about-us-right-heading">
                                            Glencor Building Materials (Dubai)
                                        </h3>
                                        <p className="home-about-us-right-desc">
                                            Established in 2022, Glencor Building Materials has become a trusted name in construction supplies — from premium sandpapers, floor and wall tiles, to sanitary ware. We serve essential, commercial, and industrial projects with products sourced to meet the highest standards of durability, design, and performance — delivering value, consistency, and excellence with every order.
                                        </p>
                                        <a href="">learn more</a>
                                    </div>
                                    <div className="home-about-us-left is-fliped">
                                        <div className="image-wrapper">
                                            <img src={AboutUsTwo} alt="about-us-two" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className="section is-misson">
            <div className="page-padding">
                <div className="container-large">
                    <div className="padding-section-large">
                        <div className="home-misson-component">
                            <div className="section-heading-wrapper">
                                <div className="section-name">Our Purpose and Future</div>
                                <h2 className="section-heading">
                                    Guided by Mission, Inspired by Vision Shaping Trade with Trust and Innovation.
                                </h2>
                            </div>
                            <div className="home-mission-grid">
                                <div className="home-mission-left">
                                    <div className="image-wrapper">
                                        <img src={Vission} alt="vission and mission" />
                                    </div>
                                </div>
                                <div className="home-mission-right">
                                    <div className="home-mission-content-wrapper">
                                        <h3 className="home-mission-heading">Our Mission</h3>
                                        <p className="home-mission-desc">
                                            To connect regional and international markets through ethical trade, delivering trusted building materials and high-quality food products that meet the diverse needs of every customer.
                                        </p>
                                    </div>
                                    <div className="home-mission-content-wrapper">
                                        <h3 className="home-mission-heading">Our Mission</h3>
                                        <p className="home-mission-desc">
                                            To connect regional and international markets through ethical trade, delivering trusted building materials and high-quality food products that meet the diverse needs of every customer.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Home