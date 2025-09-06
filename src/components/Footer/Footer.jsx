import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
    return (
        <div className='footer' id='footer'>
            <div className="footer-content">
                <div className="footer-content-left">
                    <img src={assets.logo} alt="" />
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus, illo voluptas. Veritatis, soluta voluptate? Aliquam quos ipsa minima facilis eveniet nobis earum beatae accusantium atque facere, distinctio reprehenderit omnis sapiente.</p>
                    <div className='footer-social-icons'>
                        <img src={assets.facebook_icon} alt="Facebook" />
                        <img src={assets.twitter_icon} alt="Twitter" />
                        <img src={assets.linkedin_icon} alt="Instagram" />
                    </div>
                </div>
                <div className="footer-content-center">
                    <h3>Quick Links</h3>
                    <ul>
                        <li>About Us</li>
                        <li>Contact Us</li>
                        <li>Privacy Policy</li>
                        <li>Terms of Service</li>
                    </ul>

                </div>
                <div className="footer-content-right">
                    <h3>Contact Us</h3>
                    <p>Email: support@example.com</p>
                    <p>Phone: +1 (555) 123-4567</p>
                    <p>Address: 123 Food Street, Food City, FC 12345</p>
                    <p>Follow us on social media for the latest updates!</p>
                    <div className='footer-social-icons'>
                        <img src={assets.facebook_icon} alt="Facebook" />
                        <img src={assets.twitter_icon} alt="Twitter" />
                        <img src={assets.linkedin_icon} alt="LinkedIn" />
                    </div>
                    <p>Subscribe to our newsletter for the latest updates!</p>
                    <form className='footer-subscribe-form'>
                        <input type="email" placeholder="Enter your email" />
                        <button type="submit">Subscribe</button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Footer