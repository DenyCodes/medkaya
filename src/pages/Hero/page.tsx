import {
  Container,
  ColunaTexto,
  ColunaImagem,
  Titulo,
  Paragrafo,
  Botao
} from './styles'
import img2 from '../../images/logo2.png'

const Hero = () => {
  return (
    <Container>
      <ColunaImagem>
        <img src={img2} alt="Ebook Cannabis no Autismo" />
      </ColunaImagem>

      <ColunaTexto>
        <Titulo>
          Você está em busca de uma abordagem inovadora para lidar com o
          Autismo?
        </Titulo>

        <Paragrafo>
          Está em busca de alternativas mais humanas e eficazes no cuidado com o
          autismo? Baixe agora o e-book Cannabis no Autismo: Um novo olhar para
          o cuidado e descubra como a cannabis medicinal tem sido estudada como
          uma abordagem terapêutica e natural no manejo do Transtorno do
          Espectro Autista (TEA).
        </Paragrafo>

        <Paragrafo>
          Neste guia, você encontrará informações atualizadas sobre o potencial
          da cannabis para auxiliar no controle de sintomas como agitação,
          ansiedade, alterações no sono, dificuldades sensoriais e
          comportamentais sempre com base em evidências científicas e práticas
          clínicas reais.
        </Paragrafo>

        <Paragrafo>
          Com uma linguagem acessível e sensível, este material é indicado para
          familiares, cuidadores e profissionais que buscam compreender melhor o
          TEA e promover um cuidado mais individualizado, empático e focado na
          qualidade de vida.
        </Paragrafo>

        <Paragrafo>
          A MedKaya convida você a descobrir novas perspectivas no
          acompanhamento de pessoas com autismo, transformando informação em
          ferramenta de apoio e bem-estar, com uma abordagem atual, consciente e
          centrada em quem mais precisa.
        </Paragrafo>

        <Botao>Clique aqui para começar</Botao>
      </ColunaTexto>
    </Container>
  )
}

export default Hero
