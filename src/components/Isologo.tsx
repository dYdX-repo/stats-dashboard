import styled from "styled-components";

const StyledImage = styled.img`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
`;

export default function Isologo() {
  return <StyledImage src="/assets/logos/fuul-isologo-color.webp" alt="Fuul" />;
}
