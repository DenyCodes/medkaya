import Card from '../../components/Card/card'

const Info = () => {
  return (
    <div>
      <div>
        <Card
          label={'INFORMAÇÕES ESSENCIAIS'}
          paragrafo={
            'Descubra tudo  o que você precisa saber sobre a cannabis medicinal, seus benefícios e como ela pode transformar a vida de quem você ama.'
          }
        />
      </div>
      <div>
        <Card
          label={'GUIA DE INÍCIO'}
          paragrafo={
            'Passo a passo sobre como começar o tratamento com cannabis pela Medkaya, incluindo como obter a prescrição médica e a autorização necessária.'
          }
        />
      </div>
      <div>
        <Card
          label={'DICAS PRÁTICAS'}
          paragrafo={
            'Sugestões e conselhos úteis para integrar a cannabis medicinal no tratamento diário de forma segura e eficaz.'
          }
        />
      </div>
      <div>
        <Card
          label={'APOIO E ACOLHIMENTO'}
          paragrafo={
            'Saiba mais sobre como a Medkaya pode ajudar sua família durante toto o processo, com suporte contínuo e acolhimento responsável.'
          }
        />
      </div>
    </div>
  )
}
export default Info
