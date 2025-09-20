import styled from 'styled-components'

export const Logo = styled.div`
  width: 100%;
  background-color: #0a667d;
  padding: 20px 0;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const Img = styled.img`
  height: 120px;
  max-width: 80%;
  object-fit: contain;

  @media (max-width: 768px) {
    height: 80px;
  }
`

export const Span = styled.span`
  width: 100%;
  height: 16px;
  background-color: #148dab;
`

export const Header = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`
