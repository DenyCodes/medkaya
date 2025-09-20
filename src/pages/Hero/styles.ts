import styled from 'styled-components'

export const Container = styled.section`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 40px;
  max-width: 1200px;
  margin: 100px auto;
  padding: 20px;

  @media (max-width: 1024px) {
    flex-direction: column;
    text-align: center;
  }
`

export const ColunaImagem = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;

  img {
    max-width: 100%;
    height: auto;
  }
`

export const ColunaTexto = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
`

export const Titulo = styled.h1`
  text-align: center;
  top: 23%;
  width: 40%;
  margin-left: -15%;
  position: absolute;
  font-size: 28px;
  font-weight: 700;
  font-family: Poppins;

  color: #212529;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    width: 50%;
    position: relative;
    margin: 0;
    font-size: 22px;
    margin-left: 29%;
  }
`

export const Paragrafo = styled.p`
  width: 641px;
  position: relative;
  font-size: 27px;
  line-height: 35px;
  font-family: Poppins;
  color: #212529;
  text-align: justify;
  display: inline-block;

  @media (max-width: 768px) {
    font-size: 16px;
    line-height: 24px;
    width: 100%;
  }
`

export const Botao = styled.button`
  margin-top: 30px;
  align-self: flex-start;
  padding: 14px 32px;
  background-color: #ffd43b;
  border: none;
  border-radius: 40px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background-color: #f0c419;
  }

  @media (max-width: 1024px) {
    align-self: center;
  }
`
