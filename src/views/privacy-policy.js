import React from 'react'
import { Link } from 'react-router-dom'

import { Helmet } from 'react-helmet'

import './privacy-policy.css'

const PRIVACYPOLICY = (props) => {
  return (
    <div className="privacypolicy-container10">
      <Helmet>
        <title>PRIVACY-POLICY - Letter Mechanic</title>
        <meta property="og:title" content="PRIVACY-POLICY - Letter Mechanic" />
      </Helmet>
      <header
        data-thq="thq-navbar"
        className="privacypolicy-navbar-interactive"
      >
        <Link to="/" className="privacypolicy-navlink1">
          <img
            alt="logo"
            src="/act%20mech-1500w.png"
            className="privacypolicy-image1"
          />
        </Link>
        <div data-thq="thq-navbar-nav" className="privacypolicy-desktop-menu">
          <nav className="privacypolicy-links1"></nav>
          <div className="privacypolicy-buttons">
            <Link to="/" className="privacypolicy-login1 button">
              Home
            </Link>
            <Link to="/support" className="privacypolicy-login2 button">
              Support
            </Link>
            <Link to="/status" className="privacypolicy-register button">
              Status
            </Link>
          </div>
        </div>
        <div data-thq="thq-burger-menu" className="privacypolicy-burger-menu">
          <svg viewBox="0 0 1024 1024" className="privacypolicy-icon10">
            <path d="M128 554.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667zM128 298.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667zM128 810.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667z"></path>
          </svg>
        </div>
        <div data-thq="thq-mobile-menu" className="privacypolicy-mobile-menu">
          <div className="privacypolicy-nav">
            <div className="privacypolicy-top">
              <img
                alt="image"
                src="/act%20mech-1500w.png"
                className="privacypolicy-logo"
              />
              <div
                data-thq="thq-close-menu"
                className="privacypolicy-close-menu"
              >
                <svg viewBox="0 0 1024 1024" className="privacypolicy-icon12">
                  <path d="M810 274l-238 238 238 238-60 60-238-238-238 238-60-60 238-238-238-238 60-60 238 238 238-238z"></path>
                </svg>
              </div>
            </div>
            <nav className="privacypolicy-links2">
              <span className="privacypolicy-text10">Home</span>
              <span className="privacypolicy-text11">Support</span>
              <span className="privacypolicy-text12">Status</span>
            </nav>
          </div>
          <div>
            <svg
              viewBox="0 0 950.8571428571428 1024"
              className="privacypolicy-icon14"
            >
              <path d="M925.714 233.143c-25.143 36.571-56.571 69.143-92.571 95.429 0.571 8 0.571 16 0.571 24 0 244-185.714 525.143-525.143 525.143-104.571 0-201.714-30.286-283.429-82.857 14.857 1.714 29.143 2.286 44.571 2.286 86.286 0 165.714-29.143 229.143-78.857-81.143-1.714-149.143-54.857-172.571-128 11.429 1.714 22.857 2.857 34.857 2.857 16.571 0 33.143-2.286 48.571-6.286-84.571-17.143-148-91.429-148-181.143v-2.286c24.571 13.714 53.143 22.286 83.429 23.429-49.714-33.143-82.286-89.714-82.286-153.714 0-34.286 9.143-65.714 25.143-93.143 90.857 112 227.429 185.143 380.571 193.143-2.857-13.714-4.571-28-4.571-42.286 0-101.714 82.286-184.571 184.571-184.571 53.143 0 101.143 22.286 134.857 58.286 41.714-8 81.714-23.429 117.143-44.571-13.714 42.857-42.857 78.857-81.143 101.714 37.143-4 73.143-14.286 106.286-28.571z"></path>
            </svg>
            <svg
              viewBox="0 0 877.7142857142857 1024"
              className="privacypolicy-icon16"
            >
              <path d="M585.143 512c0-80.571-65.714-146.286-146.286-146.286s-146.286 65.714-146.286 146.286 65.714 146.286 146.286 146.286 146.286-65.714 146.286-146.286zM664 512c0 124.571-100.571 225.143-225.143 225.143s-225.143-100.571-225.143-225.143 100.571-225.143 225.143-225.143 225.143 100.571 225.143 225.143zM725.714 277.714c0 29.143-23.429 52.571-52.571 52.571s-52.571-23.429-52.571-52.571 23.429-52.571 52.571-52.571 52.571 23.429 52.571 52.571zM438.857 152c-64 0-201.143-5.143-258.857 17.714-20 8-34.857 17.714-50.286 33.143s-25.143 30.286-33.143 50.286c-22.857 57.714-17.714 194.857-17.714 258.857s-5.143 201.143 17.714 258.857c8 20 17.714 34.857 33.143 50.286s30.286 25.143 50.286 33.143c57.714 22.857 194.857 17.714 258.857 17.714s201.143 5.143 258.857-17.714c20-8 34.857-17.714 50.286-33.143s25.143-30.286 33.143-50.286c22.857-57.714 17.714-194.857 17.714-258.857s5.143-201.143-17.714-258.857c-8-20-17.714-34.857-33.143-50.286s-30.286-25.143-50.286-33.143c-57.714-22.857-194.857-17.714-258.857-17.714zM877.714 512c0 60.571 0.571 120.571-2.857 181.143-3.429 70.286-19.429 132.571-70.857 184s-113.714 67.429-184 70.857c-60.571 3.429-120.571 2.857-181.143 2.857s-120.571 0.571-181.143-2.857c-70.286-3.429-132.571-19.429-184-70.857s-67.429-113.714-70.857-184c-3.429-60.571-2.857-120.571-2.857-181.143s-0.571-120.571 2.857-181.143c3.429-70.286 19.429-132.571 70.857-184s113.714-67.429 184-70.857c60.571-3.429 120.571-2.857 181.143-2.857s120.571-0.571 181.143 2.857c70.286 3.429 132.571 19.429 184 70.857s67.429 113.714 70.857 184c3.429 60.571 2.857 120.571 2.857 181.143z"></path>
            </svg>
            <svg
              viewBox="0 0 602.2582857142856 1024"
              className="privacypolicy-icon18"
            >
              <path d="M548 6.857v150.857h-89.714c-70.286 0-83.429 33.714-83.429 82.286v108h167.429l-22.286 169.143h-145.143v433.714h-174.857v-433.714h-145.714v-169.143h145.714v-124.571c0-144.571 88.571-223.429 217.714-223.429 61.714 0 114.857 4.571 130.286 6.857z"></path>
            </svg>
          </div>
        </div>
      </header>
      <div className="privacypolicy-container11">
        <div className="privacypolicy-container12">
          <span className="privacypolicy-text13">PRIVACY POLICY</span>
          <div className="privacypolicy-container13">
            <span className="privacypolicy-text14">1. Introduction</span>
            <span className="privacypolicy-text15">
              Letter Mechanic (&quot;we&quot;, &quot;us&quot;, or
              &quot;our&quot;) respects the privacy of our users
              (&quot;user&quot; or &quot;you&quot;). This Privacy Policy
              explains how we collect, use, disclose, and safeguard your
              information when you visit our website
              https://www.lettermechanic.com including any other media form,
              media channel, mobile website, or mobile application related or
              connected thereto. By using our services, you agree to the
              collection and use of information in accordance with this policy.
            </span>
          </div>
          <div className="privacypolicy-container14">
            <span className="privacypolicy-text16">
              2. Information Collection
            </span>
            <span className="privacypolicy-text17">
              <span>
                We collect information that you voluntarily provide to us when
                you register on the site, express an interest in obtaining
                information about us or our products and services, or otherwise
                when you contact us. The personal information we collect may
                include:
              </span>
              <br></br>
              <br></br>
              <span> •</span>
              <span>Name</span>
              <br></br>
              <span> •</span>
              <span>Address</span>
              <br></br>
              <span> •</span>
              <span>Email address</span>
              <br></br>
              <span> •</span>
              <span>Phone number</span>
              <br></br>
              <span> •</span>
              <span>
                Work history and other information included in your worksheet
              </span>
            </span>
          </div>
          <div className="privacypolicy-container15">
            <span className="privacypolicy-text35">3. User Information</span>
            <span className="privacypolicy-text36">
              <span className="privacypolicy-text37">
                The information we collect is used to provide and improve our
                services, including:
              </span>
              <br className="privacypolicy-text38"></br>
              <br className="privacypolicy-text39"></br>
              <span className="privacypolicy-text40">•</span>
              <span className="privacypolicy-text41">
                To personalize your experience and to allow us to deliver the
                type of content and product offerings in which you are most
                interested
              </span>
              <br></br>
              <span>•</span>
              <span className="privacypolicy-text44">
                To improve our website in order to better serve you.
              </span>
              <br></br>
              <span>•</span>
              <span className="privacypolicy-text47">
                To allow us to better service you in responding to your customer
                service requests.
              </span>
              <br></br>
              <span>•</span>
              <span className="privacypolicy-text50">
                To administer a contest, promotion, survey, or other site
                feature.
              </span>
              <br></br>
              <span>•</span>
              <span className="privacypolicy-text53">
                To quickly process your transactions.
              </span>
              <br></br>
              <span>•</span>
              <span className="privacypolicy-text56">
                To send periodic emails regarding your order or other products
                and services.
              </span>
            </span>
          </div>
          <div className="privacypolicy-container16">
            <span className="privacypolicy-text57">
              4. Sharing of Information
            </span>
            <span className="privacypolicy-text58">
              We do not sell, trade, or otherwise transfer to outside parties
              your Personally Identifiable Information unless we provide users
              with advance notice. This does not include website hosting
              partners and other parties who assist us in operating our website,
              conducting our business, or serving our users, so long as those
              parties agree to keep this information confidential.
            </span>
          </div>
          <div className="privacypolicy-container17">
            <span className="privacypolicy-text59">5. Data Protection</span>
            <span className="privacypolicy-text60">
              We implement a variety of security measures to maintain the safety
              of your personal information. Your personal information is
              contained behind secured networks and is only accessible by a
              limited number of persons who have special access rights to such
              systems, and are required to keep the information confidential.
            </span>
          </div>
          <div className="privacypolicy-container18">
            <span className="privacypolicy-text61">
              6. Your Rights Under the CCPA
            </span>
            <span className="privacypolicy-text62">
              If you are a resident of California, you have the right under the
              California Consumer Privacy Act (CCPA) to request that we disclose
              certain information to you about our collection and use of your
              personal information over the past 12 months. You also have the
              right to request that we delete any of your personal information
              that we collected from you and retained, subject to certain
              exceptions.
            </span>
          </div>
          <div className="privacypolicy-container19">
            <span className="privacypolicy-text63">
              7. Changes to This Privacy Policy
            </span>
            <span className="privacypolicy-text64">
              We reserve the right to make changes to this Privacy Policy at any
              time and for any reason. We will alert you about any changes by
              updating the &quot;Last Updated&quot; date of this Privacy Policy.
              You are encouraged to periodically review this Privacy Policy to
              stay informed of updates.
            </span>
          </div>
          <div className="privacypolicy-container20">
            <span className="privacypolicy-text65">8. Contact Us</span>
            <span className="privacypolicy-text66">
              If you have questions or comments about this Privacy Policy,
              please contact us at: support@lettermechanic.com
            </span>
          </div>
        </div>
      </div>
      <div className="privacypolicy-container21">
        <div className="privacypolicy-container22">
          <Link to="/terms-of-service" className="privacypolicy-navlink2">
            Terms of Use
            <span
              dangerouslySetInnerHTML={{
                __html: ' ',
              }}
            />
          </Link>
          <span className="privacypolicy-text67">
            |
            <span
              dangerouslySetInnerHTML={{
                __html: ' ',
              }}
            />
          </span>
          <Link to="/privacy-policy" className="privacypolicy-navlink3">
            Privacy Policy
          </Link>
          <span className="privacypolicy-text68">
            |
            <span
              dangerouslySetInnerHTML={{
                __html: ' ',
              }}
            />
          </span>
          <Link to="/delivery-policy" className="privacypolicy-navlink4">
            Delivery
          </Link>
          <span className="privacypolicy-text69">
            |
            <span
              dangerouslySetInnerHTML={{
                __html: ' ',
              }}
            />
          </span>
          <Link to="/refund-policy" className="privacypolicy-navlink5">
            Refunds
          </Link>
          <span className="privacypolicy-text70">
            |
            <span
              dangerouslySetInnerHTML={{
                __html: ' ',
              }}
            />
          </span>
          <Link to="/support" className="privacypolicy-navlink6">
            Customer Support
          </Link>
        </div>
        <img
          alt="image"
          src="/cards-200h.png"
          className="privacypolicy-image2"
        />
      </div>
      <div className="privacypolicy-container23">
        <span className="privacypolicy-text71">
          <span>
            Copyright 2024
            <span
              dangerouslySetInnerHTML={{
                __html: ' ',
              }}
            />
          </span>
          <span className="privacypolicy-text73">Letter Mechanic</span>
          <span>
            {' '}
            by LegalRocket LLC - 30 N Gould St Ste R Sheridan, WY 82801 USA
          </span>
        </span>
      </div>
    </div>
  )
}

export default PRIVACYPOLICY
