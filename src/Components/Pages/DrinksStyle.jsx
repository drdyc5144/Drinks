import styled from "styled-components";

export const DrinksContainer = styled.div`
  width: 100%;
  height: auto;
  display: flex;
  align-items: center;
  flex-direction: column;
  background-color: #f4f4f4;
`;
export const Image = styled.div`
  width: 90%;
  height: 39vh;
  border-radius: 0.4rem;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 0.4rem;
  }
`;

export const Menu = styled.div`
  width: 90%;
  height: 18vh;
  align-items: center;
  display: flex;

  ul {
    list-style: none;
    display: flex;
    gap: 2.7rem;

    li {
      font-size: 1.2rem;
      border-bottom: 0.2rem solid transparent;
    }
  }
  li:hover {
    cursor: pointer;
    border-bottom: 0.2rem solid #6b7153;
  }
`;

export const DrinksList = styled.div`
  width: 90%;
  /* height: auto; */
  height: 100vh;
  justify-content: space-between;
  min-height: max-content;
  background-color: #4021b1;
  display: flex;
  flex-wrap: wrap;
  overflow: hidden;
  gap: 1.2rem;
  max-height: max-content;

  .Card_holder {
    width: 23.5%;
    height: 69vh;
    border-radius: 0.4rem;
    gap: 0.8rem;
    flex-direction: column;
    display: flex;
    margin-top: 1rem;
    align-items: center;
    background-color: white;
    box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
  }

  .Product_holder {
    width: 100%;
    height: 43vh;
    color: white;
    border-top: 1rem;
    position: relative;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-color: 1rem;
      border-radius: 0.5rem 0.5rem 0 0;
    }
  }

  .icon {
    position: absolute;
    top: 0.8rem;
    right: 0.6rem;
    font-size: 1.7rem;
    border-radius: 50%;
    height: 3rem;
    width: 3rem;
    display: flex;
    justify-content: center;
    align-items: center;
    backdrop-filter: blur(20px);
  }

  .text {
    width: 95%;
    display: flex;
    gap: 0.5rem;
    align-items: center;
    font-size: 1rem;
    /* background-color: red; */
  }

  .title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 95%;
  }

  .description {
    display: flex;
    width: 95%;
    color: #777777;
  }

  button {
    padding: 0.6rem;
    width: 95%;
    font-size: 1rem;
    border-radius: 0.3rem;
    outline: none;
    border: none;
    color: white;
    background-color: #58603a;
    cursor: pointer;
  }
`;
