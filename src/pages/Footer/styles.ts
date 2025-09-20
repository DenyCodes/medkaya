import styled from 'styled-components'

export const FooterPage = styled.div`
  width: 100%;
  margin-top: 350px;
  position: relative;
  background-color: #0a667d;
  padding: 40px 20px;

  h1 {
    margin: 0 auto 40px;
    max-width: 536px;
    font-size: 28px;
    font-family: Poppins, sans-serif;
    color: #fff;
    text-align: center;
  }

  form {
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 30px 40px;
    max-width: 900px;
  }

  .form-group {
    display: flex;
    flex-direction: column;
  }

  .form-group.full {
    grid-column: span 2;
  }

  label {
    font-size: 18px;
    font-family: Poppins, sans-serif;
    color: #fff;
    margin-bottom: 8px;
  }

  input {
    background-color: #fff;
    height: 58px;
    border: none;
    padding: 0 20px;
    font-size: 16px;
    border-radius: 4px;
  }

  .radio-group {
    display: flex;
    flex-direction: column;
    gap: 8px;
    color: #fff;
    font-size: 16px;
  }

  .submit-btn {
    grid-column: span 2;
    margin: 40px auto 0;
    padding: 16px 40px;
    background-color: #ffd43b;
    border: none;
    border-radius: 40px;
    font-size: 18px;
    font-weight: 600;
    cursor: pointer;
    transition: 0.3s;
  }

  .submit-btn:hover {
    background-color: #f0c419;
  }

  /* 📱 Responsividade */
  @media (max-width: 768px) {
    margin-top: 150px; /* menor espaço no mobile */
    h1 {
      font-size: 22px;
      max-width: 100%;
    }

    form {
      grid-template-columns: 1fr;
      gap: 20px;
      max-width: 100%;
    }

    .form-group.full {
      grid-column: span 1;
    }

    .submit-btn {
      grid-column: span 1;
      width: 100%;
    }
  }
`

export const Foot = styled.div`
  width: 100%;
  background-color: #000;
  height: 59px;
  display: flex;
  align-items: center;
  justify-content: center;

  p {
    font-size: 16px;
    font-family: Poppins, sans-serif;
    color: #fff;
    text-align: center;
    margin: 0;
  }

  @media (max-width: 768px) {
    p {
      font-size: 14px;
      line-height: 20px;
      padding: 0 10px;
    }
  }
`
