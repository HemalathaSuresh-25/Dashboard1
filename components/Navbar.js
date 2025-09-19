import React from "react";
import { Link, useNavigate } from "react-router-dom";
import styled from "styled-components";
import { useAuth } from "../routes/AuthContext";

const Nav = styled.nav`
  background: #222;
  padding: 12px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #fff;
`;

const Logo = styled.h2`
  margin: 0;
  font-size: 22px;
  font-weight: bold;
  color: #ffcc00;
  letter-spacing: 1px;
`;

const NavLinks = styled.div`
  display: flex;
  gap: 25px;
  align-items: center;
`;

const StyledLink = styled(Link)`
  text-decoration: none;
  color: #ddd;
  font-size: 16px;
  transition: 0.3s;

  &:hover {
    color: #ffcc00;
  }

  &.active {
    border-bottom: 2px solid #ffcc00;
    padding-bottom: 2px;
  }
`;

const LogoutButton = styled.button`
  background: #ff4d4d;
  border: none;
  padding: 8px 16px;
  border-radius: 5px;
  color: white;
  font-size: 15px;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background: #cc0000;
  }
`;

const Navbar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <Nav>
      <Logo>My App</Logo>
      <NavLinks>
        <StyledLink to="/dashboard/home">Home</StyledLink>
        <StyledLink to="/dashboard/about">About</StyledLink>
        <StyledLink to="/dashboard/profile">Profile</StyledLink>
        <LogoutButton onClick={handleLogout}>Logout</LogoutButton>
      </NavLinks>
    </Nav>
  );
};

export default Navbar;
