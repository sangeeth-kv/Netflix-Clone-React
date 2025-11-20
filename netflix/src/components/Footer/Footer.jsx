import React from 'react'
import "./Footer.css"

function Footer() {
  return (
    <div>
         <div className='footer-main-div'>
        <div className='col-1'>
            <ul>
                <li>FAQ</li>
                <li>Investor Relations</li>
                <li>Privacy</li>
                <li>Speed Test</li>
            </ul>
        </div>
        <div className='col-2'>
            <ul>
                <li>Help Center</li>
                <li>Jobs</li>
                <li>Cookie Preferences</li>
                <li>Legal Notices</li>
            </ul>
        </div>
        <div className="col-3">
            <ul>
                <li>Accounts</li>
                <li>Ways to Watch</li>
                <li>Corporate Information</li>
                <li>Only on Netflix</li>
            </ul>
        </div>
        <div className="col-4">
            <ul>
                <li>Media Centre</li>
                <li>Terms of Use</li>
                <li>Contact Us</li>
            </ul>
        </div>
    </div>
        <div className='footer-contents'>
            Netflix India
        </div>
        <div className="footer-contents">
            This page is protected by Google reCAPTCHA to ensure you're not a bot.<a href="">Learn more.</a>
        </div>
    </div>
  )
}

export default Footer