import { Outlet } from "react-router-dom";
import styled from "styled-components";
import Navbar from "./Navbar"; 
import { ThemeProvider } from "styled-components";
import { darkTheme, theme } from "../../../styles/theme";
import { Footer } from "./Footer";
import { useUserStore } from "../../../store/UserStore";


const LayoutContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: ${({ theme }) => theme.colors.background};
`;

const MainContent = styled.main`
  flex: 1;
  width: 100%;
  max-width: ${({ theme }) => theme.breakpoints.desktop};
  margin: 0 auto; 
  display: flex;
  flex-direction: column;
`;


export default function Layout() {
    const {isDarkTheme}= useUserStore();

    return (
        <ThemeProvider theme={isDarkTheme ? darkTheme : theme}>
            <LayoutContainer>
                <Navbar />
                    <MainContent>
                        <Outlet />
                    </MainContent>
                <Footer />
            </LayoutContainer>
        </ThemeProvider>
    );
};