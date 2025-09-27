import React from "react";
import { DrinksContainer, Image, Menu, DrinksList } from "./DrinksStyle";
import Drinks from "../../assets/Drinks/Fruit.jpg";
import juice from "../../assets/Drinks/juice.jpg";
import { BiCartAdd } from "react-icons/bi";
import { GiScooter } from "react-icons/gi";

const Fruit = () => {
  return (
    <DrinksContainer>
      <Image>
        <img src={Drinks} alt="" />
      </Image>
      <Menu>
        <ul>
          <li>Englist Breakfast</li>
          <li>Healthy Breakfast</li>
          <li>African Breakfast</li>
          <li>Drink</li>
          <li>Curated Combo</li>
        </ul>
      </Menu>
      <DrinksList>
        <div className="Card_holder">
          <div className="Product_holder">
            <div className="icon">
              <BiCartAdd />
            </div>

            <img src={juice} alt="" />
          </div>
          <div className="text">
            <GiScooter style={{ fontSize: "1.3rem" }} />
            <small>from 10 - 20 min</small>
          </div>
          <div className="title">
            <h3>Orange Juice</h3> <h4>₦7,000</h4>
          </div>
          <div className="description">
            <p>Chilled orange joice</p>
          </div>
          <button>Order Now</button>
        </div>

        <div className="Card_holder"></div>
        <div className="Card_holder"></div>
        <div className="Card_holder"></div>
        <div className="Card_holder"></div>
      </DrinksList>
    </DrinksContainer>
  );
};

export default Fruit;
