import React from "react";
import {
  FooterContainer,
  FooterHolder,
  FooterContent,
  FooterIcon,
} from "./FooterStyle";
import { RxTwitterLogo } from "react-icons/rx";
import { IoLogoInstagram } from "react-icons/io";
import Footerlogo from "../../assets/Footerlogo.png";
const Footer = () => {
  return (
    <FooterContainer>
      <FooterHolder>
        <FooterContent>
          <div className="Footerlogo">
            <img src={Footerlogo} alt="" />
          </div>
          <div className="location">
            <h3>Locations</h3>
            <ul>
              <li>Lekki Peninsula</li>
              <li>Lekki Peninsula ll</li>
              <li>Bella Vista</li>
            </ul>
          </div>

          <div className="Download">
            <h3>Download</h3>
            <ul>
              <li>Google Play Store</li>
              <li>iOS App Store</li>
            </ul>
          </div>

          <div className="Help">
            <h3>Get Help</h3>
            <ul>
              <li>Email</li>
            </ul>
          </div>

          <div className="legal">
            <h3>Legal</h3>
            <ul>
              <li>Privacy Policy</li>
              <li>Teams of Use</li>
            </ul>
          </div>
        </FooterContent>

        <FooterIcon>
          <small>© 2025, Brekkie</small>
          <div className="icons">
            <RxTwitterLogo />
            <IoLogoInstagram />
          </div>
        </FooterIcon>
      </FooterHolder>
    </FooterContainer>
  );
};

export default Footer;
