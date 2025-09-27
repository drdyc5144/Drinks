import styled from "styled-components";

export const FooterContainer = styled.div`
  width: 100%;
  height: 55vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: #373737;
`;

export const FooterHolder = styled.div`
  width: 90%;
  height: 55vh;
  align-items: center;
  display: flex;
  flex-direction: column;
`;

export const FooterContent = styled.div`
  width: 100%;
  /* background-color: green; */
  height: 45vh;
  display: flex;
  align-items: center;

  .Footerlogo {
    width: 28%;
    height: 45vh;
    display: flex;
    align-items: center;

    img {
      width: 50%;
    }
  }

  .location {
    display: flex;
    justify-content: center;
    width: 20%;
    height: 45vh;
    flex-direction: column;
    line-height: 2rem;

    h3 {
      margin-right: 2.3rem;
      font-weight: 600;
      color: white;
    }

    ul {
      list-style-type: none;
      li {
        color: white;
        cursor: pointer;
        transition: color 0.3s ease;

        &:hover {
          color: #777777;
        }
      }
    }
  }

  .Download {
    display: flex;
    justify-content: center;
    width: 20%;
    flex-direction: column;
    line-height: 2rem;
    height: auto;
    min-height: 45%;
    color: white;
    margin-bottom: 2rem;

    ul {
      list-style-type: none;

      li {
        color: white;
        cursor: pointer;
        transition: color 0.3s ease;

        &:hover {
          color: #6b7153;
        }
      }
    }
  }

  .Help {
    display: flex;
    justify-content: center;
    width: 20%;
    flex-direction: column;
    line-height: 2rem;
    height: auto;
    min-height: 45%;
    color: white;
    margin-bottom: 4rem;

    ul {
      list-style-type: none;

      li {
        color: white;
        cursor: pointer;
        transition: color 0.3s ease;

        &:hover {
          color: #6b7153;
        }
      }
    }
  }
  .legal {
    display: flex;
    width: 12%;
    height: auto;
    min-height: 45%;
    flex-direction: column;
    line-height: 2rem;
    height: auto;

    h3 {
      margin-left: 3rem;
      color: white;
    }

    margin-bottom: 2rem;

    ul {
      list-style-type: none;

      li {
        margin-left: 3rem;
        color: white;
        cursor: pointer;
        transition: color 0.3s ease;

        &:hover {
          color: #6b7153;
        }
      }
    }
  }
`;

export const FooterIcon = styled.div`
  width: 100%;
  height: 10vh;
  align-items: center;
  justify-content: space-between;
  display: flex;

  small {
    color: white;
    font-size: 1rem;
    letter-spacing: 0.1rem;
  }
  .icons {
    color: white;
    display: flex;
    font-size: 1.8rem;
    gap: 1rem;
    cursor: pointer;
  }
`;
