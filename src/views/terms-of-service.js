import React from 'react'
import { Link } from 'react-router-dom'

import { Helmet } from 'react-helmet'

import './terms-of-service.css'

const TermsOfService = (props) => {
  return (
    <div className="terms-of-service-container10">
      <Helmet>
        <title>Terms-of-Service - Letter Mechanic</title>
        <meta
          property="og:title"
          content="Terms-of-Service - Letter Mechanic"
        />
      </Helmet>
      <header
        data-thq="thq-navbar"
        className="terms-of-service-navbar-interactive"
      >
        <Link to="/" className="terms-of-service-navlink1">
          <img
            alt="logo"
            src="/act%20mech-1500w.png"
            className="terms-of-service-image1"
          />
        </Link>
        <div
          data-thq="thq-navbar-nav"
          className="terms-of-service-desktop-menu"
        >
          <nav className="terms-of-service-links1"></nav>
          <div className="terms-of-service-buttons">
            <Link to="/" className="terms-of-service-login1 button">
              Home
            </Link>
            <Link to="/support" className="terms-of-service-login2 button">
              Support
            </Link>
            <Link to="/status" className="terms-of-service-register button">
              Status
            </Link>
          </div>
        </div>
        <div
          data-thq="thq-burger-menu"
          className="terms-of-service-burger-menu"
        >
          <svg viewBox="0 0 1024 1024" className="terms-of-service-icon10">
            <path d="M128 554.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667zM128 298.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667zM128 810.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667z"></path>
          </svg>
        </div>
        <div
          data-thq="thq-mobile-menu"
          className="terms-of-service-mobile-menu"
        >
          <div className="terms-of-service-nav">
            <div className="terms-of-service-top">
              <img
                alt="image"
                src="/act%20mech-1500w.png"
                className="terms-of-service-logo"
              />
              <div
                data-thq="thq-close-menu"
                className="terms-of-service-close-menu"
              >
                <svg
                  viewBox="0 0 1024 1024"
                  className="terms-of-service-icon12"
                >
                  <path d="M810 274l-238 238 238 238-60 60-238-238-238 238-60-60 238-238-238-238 60-60 238 238 238-238z"></path>
                </svg>
              </div>
            </div>
            <nav className="terms-of-service-links2">
              <span className="terms-of-service-text10">Home</span>
              <span className="terms-of-service-text11">Support</span>
              <span className="terms-of-service-text12">Status</span>
            </nav>
          </div>
          <div>
            <svg
              viewBox="0 0 950.8571428571428 1024"
              className="terms-of-service-icon14"
            >
              <path d="M925.714 233.143c-25.143 36.571-56.571 69.143-92.571 95.429 0.571 8 0.571 16 0.571 24 0 244-185.714 525.143-525.143 525.143-104.571 0-201.714-30.286-283.429-82.857 14.857 1.714 29.143 2.286 44.571 2.286 86.286 0 165.714-29.143 229.143-78.857-81.143-1.714-149.143-54.857-172.571-128 11.429 1.714 22.857 2.857 34.857 2.857 16.571 0 33.143-2.286 48.571-6.286-84.571-17.143-148-91.429-148-181.143v-2.286c24.571 13.714 53.143 22.286 83.429 23.429-49.714-33.143-82.286-89.714-82.286-153.714 0-34.286 9.143-65.714 25.143-93.143 90.857 112 227.429 185.143 380.571 193.143-2.857-13.714-4.571-28-4.571-42.286 0-101.714 82.286-184.571 184.571-184.571 53.143 0 101.143 22.286 134.857 58.286 41.714-8 81.714-23.429 117.143-44.571-13.714 42.857-42.857 78.857-81.143 101.714 37.143-4 73.143-14.286 106.286-28.571z"></path>
            </svg>
            <svg
              viewBox="0 0 877.7142857142857 1024"
              className="terms-of-service-icon16"
            >
              <path d="M585.143 512c0-80.571-65.714-146.286-146.286-146.286s-146.286 65.714-146.286 146.286 65.714 146.286 146.286 146.286 146.286-65.714 146.286-146.286zM664 512c0 124.571-100.571 225.143-225.143 225.143s-225.143-100.571-225.143-225.143 100.571-225.143 225.143-225.143 225.143 100.571 225.143 225.143zM725.714 277.714c0 29.143-23.429 52.571-52.571 52.571s-52.571-23.429-52.571-52.571 23.429-52.571 52.571-52.571 52.571 23.429 52.571 52.571zM438.857 152c-64 0-201.143-5.143-258.857 17.714-20 8-34.857 17.714-50.286 33.143s-25.143 30.286-33.143 50.286c-22.857 57.714-17.714 194.857-17.714 258.857s-5.143 201.143 17.714 258.857c8 20 17.714 34.857 33.143 50.286s30.286 25.143 50.286 33.143c57.714 22.857 194.857 17.714 258.857 17.714s201.143 5.143 258.857-17.714c20-8 34.857-17.714 50.286-33.143s25.143-30.286 33.143-50.286c22.857-57.714 17.714-194.857 17.714-258.857s5.143-201.143-17.714-258.857c-8-20-17.714-34.857-33.143-50.286s-30.286-25.143-50.286-33.143c-57.714-22.857-194.857-17.714-258.857-17.714zM877.714 512c0 60.571 0.571 120.571-2.857 181.143-3.429 70.286-19.429 132.571-70.857 184s-113.714 67.429-184 70.857c-60.571 3.429-120.571 2.857-181.143 2.857s-120.571 0.571-181.143-2.857c-70.286-3.429-132.571-19.429-184-70.857s-67.429-113.714-70.857-184c-3.429-60.571-2.857-120.571-2.857-181.143s-0.571-120.571 2.857-181.143c3.429-70.286 19.429-132.571 70.857-184s113.714-67.429 184-70.857c60.571-3.429 120.571-2.857 181.143-2.857s120.571-0.571 181.143 2.857c70.286 3.429 132.571 19.429 184 70.857s67.429 113.714 70.857 184c3.429 60.571 2.857 120.571 2.857 181.143z"></path>
            </svg>
            <svg
              viewBox="0 0 602.2582857142856 1024"
              className="terms-of-service-icon18"
            >
              <path d="M548 6.857v150.857h-89.714c-70.286 0-83.429 33.714-83.429 82.286v108h167.429l-22.286 169.143h-145.143v433.714h-174.857v-433.714h-145.714v-169.143h145.714v-124.571c0-144.571 88.571-223.429 217.714-223.429 61.714 0 114.857 4.571 130.286 6.857z"></path>
            </svg>
          </div>
        </div>
      </header>
      <div className="terms-of-service-container11">
        <div className="terms-of-service-container12">
          <span className="terms-of-service-text13">TERMS OF SERVICE</span>
          <div className="terms-of-service-container13">
            <span className="terms-of-service-text14">1. Introduction</span>
            <span className="terms-of-service-text15">
              Welcome to Letter Mechanic. By accessing our website and using our
              services, you agree to be bound by these Terms of Service
              (&quot;Terms&quot;). If you do not agree with any part of the
              terms, you may not use our services.
            </span>
          </div>
          <div className="terms-of-service-container14">
            <span className="terms-of-service-text16">2. Services Offered</span>
            <span className="terms-of-service-text17">
              For a base fee of $69, we provide users with a worksheet to create
              a letter. We then use this worksheet to generate a letter, which
              is sent to the user for electronic signature. Upon signing, we
              mail the letter via regular postal service. We also offer a
              complimentary review service to help refine the message of the
              letter.
            </span>
          </div>
          <div className="terms-of-service-container15">
            <span className="terms-of-service-text18">3. User Information</span>
            <span className="terms-of-service-text19">
              We collect personal information such as name, address, email,
              phone number, and any additional information included in the
              worksheet, like work history. This information is used solely for
              the purpose of providing our services and will not be shared with
              third parties without user consent, except as required by law.
            </span>
          </div>
          <div className="terms-of-service-container16">
            <span className="terms-of-service-text20">4. User Content</span>
            <span className="terms-of-service-text21">
              Users retain ownership of the content they create, including
              worksheets and letters. [Your Website Name] claims no ownership
              over user-generated content.
            </span>
          </div>
          <div className="terms-of-service-container17">
            <span className="terms-of-service-text22">
              5. Payment and Refund Policy
            </span>
            <span className="terms-of-service-text23">
              Payment for our services is due upon submission of the worksheet.
              Users are entitled to a full refund if the document has not been
              signed and/or mailed. Once the document is mailed, no refunds will
              be available.
            </span>
          </div>
          <div className="terms-of-service-container18">
            <span className="terms-of-service-text24">
              6. Dispute Resolution
            </span>
            <span className="terms-of-service-text25">
              Any disputes arising out of or related to these Terms or our
              services will be resolved through binding arbitration in
              accordance with the rules of the American Arbitration Association.
              Arbitration will take place in Wyoming, USA.
            </span>
          </div>
          <div className="terms-of-service-container19">
            <span className="terms-of-service-text26">7. Governing Law</span>
            <span className="terms-of-service-text27">
              These Terms shall be governed by and construed in accordance with
              the laws of the State of Wyoming, United States, without regard to
              its conflict of law provisions.
            </span>
          </div>
          <div className="terms-of-service-container20">
            <span className="terms-of-service-text28">8. Changes to Terms</span>
            <span className="terms-of-service-text29">
              We reserve the right to modify these Terms at any time. We will
              provide notice of any significant changes and your continued use
              of our services after such changes will constitute your acceptance
              of the new Terms.
            </span>
          </div>
          <div className="terms-of-service-container21">
            <span className="terms-of-service-text30">
              9. Contact Information
            </span>
            <span className="terms-of-service-text31">
              For any questions or concerns regarding these Terms or our
              services, please contact us at support@lettermechanic.com.
            </span>
          </div>
        </div>
      </div>
      <div className="terms-of-service-container22">
        <div className="terms-of-service-container23">
          <Link to="/terms-of-service" className="terms-of-service-navlink2">
            Terms of Use
            <span
              dangerouslySetInnerHTML={{
                __html: ' ',
              }}
            />
          </Link>
          <span className="terms-of-service-text32">
            |
            <span
              dangerouslySetInnerHTML={{
                __html: ' ',
              }}
            />
          </span>
          <Link to="/privacy-policy" className="terms-of-service-navlink3">
            Privacy Policy
          </Link>
          <span className="terms-of-service-text33">
            |
            <span
              dangerouslySetInnerHTML={{
                __html: ' ',
              }}
            />
          </span>
          <Link to="/delivery-policy" className="terms-of-service-navlink4">
            Delivery
          </Link>
          <span className="terms-of-service-text34">
            |
            <span
              dangerouslySetInnerHTML={{
                __html: ' ',
              }}
            />
          </span>
          <Link to="/refund-policy" className="terms-of-service-navlink5">
            Refunds
          </Link>
          <span className="terms-of-service-text35">
            |
            <span
              dangerouslySetInnerHTML={{
                __html: ' ',
              }}
            />
          </span>
          <Link to="/support" className="terms-of-service-navlink6">
            Customer Support
          </Link>
        </div>
        <img
          alt="image"
          src="/cards-200h.png"
          className="terms-of-service-image2"
        />
      </div>
      <div className="terms-of-service-container24">
        <span className="terms-of-service-text36">
          <span>
            Copyright 2024
            <span
              dangerouslySetInnerHTML={{
                __html: ' ',
              }}
            />
          </span>
          <span className="terms-of-service-text38">Letter Mechanic</span>
          <span>
            {' '}
            by LegalRocket LLC - 30 N Gould St Ste R Sheridan, WY 82801 USA
          </span>
        </span>
      </div>
    </div>
  )
}

export default TermsOfService
