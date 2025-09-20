import { FunctionComponent } from 'react'
import { CardBody, Paragrafo, Titulo } from './styles'
import elipsy from '../../images/Ellipse 20.svg'
// import { Paragrafo } from '../../pages/Hero/styles'

type CardProps = {
  label: string
  paragrafo: string
}

const Card: FunctionComponent<CardProps> = ({ label, paragrafo }) => {
  return (
    <CardBody>
      <img src={elipsy} alt="" />
      <Titulo>{label}</Titulo>
      <hr />
      <Paragrafo>{paragrafo}</Paragrafo>
    </CardBody>
  )
}

export default Card
