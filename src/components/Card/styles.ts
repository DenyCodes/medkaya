import styled from 'styled-components'

export const CardBody = styled.div`
  width: 100%;
  max-width: 900px;
  margin: 40px auto;
  position: relative;
  box-shadow: 0px 1px 10px rgba(0, 0, 0, 0.25);
  border-radius: 10px;
  background-color: rgba(250, 250, 250, 0.86);
  padding: 20px;

  img {
    display: block;
    max-width: 120px;
  }

  hr {
    border-top: 2px solid var(--color-gainsboro);
  }
  @media (max-width: 768px) {
    width: 80%;
  }
`

export const Titulo = styled.h1`
  font-size: 24px;
  font-weight: 500;
  color: #0a667d;
  font-family: Poppins;
  margin: 10px 0;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`

export const Paragrafo = styled.div`
  font-size: 18px;
  line-height: 26px;
  font-family: Poppins;
  color: #2f3237;
  white-space: pre-wrap;
  text-align: left;
  margin-top: 10px;

  @media (max-width: 768px) {
    font-size: 16px;
    line-height: 22px;
  }
`
