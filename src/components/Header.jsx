import { NavbarCollapse, NavbarToggle, NavLink, Container, Nav, Navbar } from 'react-bootstrap';
import '../styles/HeaderStyle.css'
import { Link } from 'react-router-dom';
import Logo from '../assets/logo/logo.png'
import { useState } from 'react'


const header = () => {
  const [nav, setNav] = useState(false);

  const changeValueOnScroll = () => {
    const scrollValue = document.documentElement.scrollTop
    scrollValue > 100 ? setNav(true) : setNav(false)
  }
  
  window.addEventListener('scroll', changeValueOnScroll)

  return (
    <header>
      <Navbar collapseOnSelect expand='lg' className={`${nav === true ? "sticky" : ""}`}>
        <Container>
          <Navbar.Brand>
            <Link to='/' className='logo'>
              <img src={Logo} alt="Logo" className='img-fluid'/>
            </Link>
          </Navbar.Brand>
          <NavbarToggle aria-controls='responsive-navbar-nav' />
          <NavbarCollapse id='responsive-navbar-nav'>
            <Nav className='ms-auto'>
              <NavLink as={Link} to='/'>Home</NavLink>
              <NavLink as={Link} to='/about'>About</NavLink>
              <NavLink as={Link} to='/menu'>Our Menu</NavLink>
              <NavLink as={Link} to='/shop'>Shop</NavLink>
              <NavLink as={Link} to='blog'>Blog</NavLink>
              <NavLink as={Link} to='/contact'>Contact</NavLink>
              <NavLink as={Link} to='/'>
                <div className='cart'>
                  <i className="bi bi-bag"></i>
                  <em className='roundpoint'>2</em>
                </div>
              </NavLink>
            </Nav>
          </NavbarCollapse>

        </Container>
      </Navbar>
    </header>
  )
}

export default header
