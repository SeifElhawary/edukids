import MainLogo from '../assets/logo.png'
import { Link } from 'react-router-dom'
function Logo({className}) {
  return (
    <Link className={className} to={'/'}>
        <img className={`${className} h-auto object-cover`} src={MainLogo} alt="logo" />
    </Link>
  )
}

export default Logo