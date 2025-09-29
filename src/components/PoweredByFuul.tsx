import styled from "styled-components";
import Isologo from "./Isologo";

const FloatingButtonLink = styled.a`
  position: fixed;
  bottom: 1rem;
  right: 1rem;
  font-size: 0.75rem;
  background-color: rgba(0, 0, 0, 0.7);
  color: #99a2bd;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  display: flex;
  align-items: center;
  z-index: 1000;

  &:hover {
    background-color: rgba(255, 255, 255, 0.2);
  }
`;

const TextContainer = styled.span`
  display: flex;
  align-items: center;
  gap: 0.25rem;
`;

const LogoWrapper = styled.span`
  display: inline-block;
  width: 1.5rem;
  height: 1.5rem;
  position: relative;
  vertical-align: middle;
  margin: 0 4px;
`;

export const PoweredByFuulFloatingLabel = () => {
  return (
    <FloatingButtonLink
      href="https://fuul.xyz"
      target="_blank"
      rel="noopener noreferrer"
    >
      <TextContainer>
        Powered by
        <LogoWrapper>
          <Isologo />
        </LogoWrapper>
        Fuul
      </TextContainer>
    </FloatingButtonLink>
  );
};
