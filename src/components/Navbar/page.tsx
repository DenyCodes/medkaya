import { Header, Img, Logo, Span } from './styles'
import logo from '../../images/logo.png'
const Navbar = () => {
  return (
    <Header>
      <Logo>
        <Img src={logo} alt="" srcSet="" />
      </Logo>
      <Span />
    </Header>
  )
}

export default Navbar
