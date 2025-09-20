import { FooterPage, Foot } from './styles'

const Footer = () => {
  return (
    <>
      <FooterPage>
        <h1>Baixe agora o seu ebook gratuito:</h1>
        <form>
          <div className="form-group full">
            <label htmlFor="nome">Nome completo: *</label>
            <input type="text" id="nome" name="nome" required />
          </div>

          <div className="form-group half">
            <label htmlFor="email">E-mail: *</label>
            <input type="email" id="email" name="email" required />
          </div>

          <div className="form-group half">
            <label htmlFor="confEmail">Confirmar o E-mail: *</label>
            <input type="email" id="confEmail" name="confEmail" required />
          </div>

          <div className="form-group half">
            <label htmlFor="whatsapp">Whatsapp: * (DDD e Número)</label>
            <input type="tel" id="whatsapp" name="whatsapp" required />
          </div>

          <div className="form-group half">
            <label>Conhece tratamento com Cannabis? *</label>
            <div className="radio-group">
              <label>
                <input type="radio" name="tratamento" value="sim" /> Sim
              </label>
              <label>
                <input type="radio" name="tratamento" value="nao" /> Não
              </label>
            </div>
          </div>

          <button type="submit" className="submit-btn">
            Receber ebook
          </button>
        </form>
      </FooterPage>
      <Foot>
        <p>© MedKaya 40.343.935/0001-95. Todos os direitos reservados.</p>
      </Foot>
    </>
  )
}

export default Footer
