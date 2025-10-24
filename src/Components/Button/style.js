import styled from "styled-components";

const getType = ({ type }) => {
  switch (type) {
    case "primary":
      return `
        background: green;
        color: white;
      `;
    case "secondary":
      return `
        background: white;
        border: 1px solid black;
        color: black;
      `;
    default:
      return `
        background: crimson;
        color: white;
      `;
  }
};
export const Title = styled("h1")`
  color: ${({ color }) => `${color}`};
  font-size: 23px;
  background-color: ${(props) => props.bg && props.bg};
`;
export const ButtonWrapper = styled.button`
  width: ${({ w }) => (w ? `${w}px` : "400px")};
  height: ${({ h }) => (h ? `${h}px` : "60px")};
  background-color: ${({ b }) => (b ? b : "aqua")};
  border: none;
  border-radius: 20px;
  font-size: 16px;
  margin: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  z-index: 10;

  :hover {
    opacity: 0.8;
  }

  :active {
    transform: scale(0.9);
  }

  ${getType}
`;