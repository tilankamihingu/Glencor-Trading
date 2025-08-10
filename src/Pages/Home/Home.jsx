import React from 'react';
import './Home.css'
import HomeHero from "../../Assets/home-hero.png";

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
    </div>
  )
}

export default Home