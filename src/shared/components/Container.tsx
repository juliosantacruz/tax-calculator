import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column; 
  align-items: center;     
  gap: ${({ theme }) => theme.spacing.lg};
  padding-top: ${({ theme }) => theme.spacing.md};  
  /* min-height: 450px; */
  width: 100%;
  flex: 1;
  min-height: 100%;
  
  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    /* flex-direction: row;   */
    /* align-items: flex-start; */
    justify-content: center;
    padding-top: ${({ theme }) => theme.spacing.xl};
    min-height: auto;
  }
`;
