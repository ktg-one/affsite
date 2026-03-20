import styled, { css } from 'styled-components';

export const StyledCursor = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 36px;
  height: 36px;
  margin: -18px 0 0 -18px;
  border: 18px solid ${({ theme }) => theme.text};
  border-radius: 100%;
  transform: translate3d(-100%, -100%, 0);
  transition: all 0.1s ease-out;
  transition-property: width, height, border;
  will-change: width, height, transform, border;
  pointer-events: none;
  z-index: ${({ theme }) => theme.zIndex.cursor};
  display: flex;
  align-items: center;
  justify-content: center;

  & span {
    color: ${({ theme }) => theme.background};
    font-size: 0.75rem;
    font-weight: 900;
    text-transform: uppercase;
    pointer-events: none;
    text-align: center;
    line-height: 1;
  }

  ${({ color }) => {
    // overrides default theme color
    return (
      color &&
      css`
        border: 18px solid ${color};
      `
    );
  }};

  ${({ bordered, color, theme }) => {
    // create a bordered style when hovering elements
    return (
      bordered &&
      css`
        width: 100px;
        height: 100px;
        margin: -50px 0 0 -50px;
        border-width: 2px;
        border-color: ${color || theme.text};
        background: transparent;

        & span {
          color: ${color || theme.text};
        }
      `
    );
  }};

  @media (hover: none) and (pointer: coarse) {
    display: none;
  }
`;
