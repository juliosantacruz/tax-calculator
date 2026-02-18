import React from 'react'
import Page from '../../shared/components/Page'
import { Container } from '../../shared/components/Container'
import styled from 'styled-components';
import { MainTitle } from '../../shared/components/MainTitle';
import ThemeToggle from '../../shared/components/ToogleTheme';
import { useUserStore } from '../../store/UserStore';


const SettingsItem = styled.div`
  font-size: 1.5rem;
  color: ${({ theme }) => theme.colors.primary};
  margin: 0;
  width: 100%;
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.xl};

`;


export default function Settings() {
  const {isDarkTheme, setTheme} = useUserStore()

  return (
    <Page>
      <Container>
        <MainTitle>Settings Page</MainTitle>

        <SettingsItem>Here you can adjust your preferences and configurations.</SettingsItem>

     
        <SettingsItem>Theme:  <ThemeToggle isDark={isDarkTheme} toggle={setTheme} /></SettingsItem>

      </Container>
    </Page>
  )
}
