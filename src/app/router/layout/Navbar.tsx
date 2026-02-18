import styled from "styled-components";
import { NavLink } from "react-router-dom";
import { ROUTES_DIRECTORY } from "../routesDirectory";

const Nav = styled.nav`
  background-color: ${({ theme }) => theme.colors.surface};
  -webkit-box-shadow: ${({ theme }) => theme.shadows.navbar}; 
  box-shadow: ${({ theme }) => theme.shadows.navbar};
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 1000;
`;

const Logo = styled.h1`
  font-size: 1.5rem;
  color: ${({ theme }) => theme.colors.primary};
  margin: 0;
`;

const NavLinks = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
  align-items: center;

  .nav-link {
    text-decoration: none;
    color: ${({ theme }) => theme.colors.text};
    font-weight: 500;
    transition: color 0.3s ease;
    padding: ${({ theme }) => theme.spacing.sm};
    border-radius: 6px;

    &:hover {
      color: ${({ theme }) => theme.colors.primary};
    }
 
    &.active {
      color: ${({ theme }) => theme.colors.primary};
      background-color: ${({ theme }) => theme.colors.activeBtn};
      box-shadow: ${({ theme }) => theme.shadows.main};
    }
}
`;
 
const Navbar = ( ) => {
 
  return(
  <Nav>
    <Logo>🤖 Your Calculator</Logo>

    <NavLinks>
      <NavLink className="nav-link" to={ROUTES_DIRECTORY.home.path}>{ROUTES_DIRECTORY.home.name}</NavLink>
      <NavLink className="nav-link" to={ROUTES_DIRECTORY.settings.path}>{ROUTES_DIRECTORY.settings.name}</NavLink>
    </NavLinks>
  </Nav>
)};

export default Navbar;