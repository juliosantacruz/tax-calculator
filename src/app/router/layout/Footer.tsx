import styled from "styled-components";

export function Footer() {
  return (
    <FooterContainer>
      <Content>
        <Divider />
        <Text>
          TaxCalculator are based on simplified federal tax brackets and are for educational purposes only.
        </Text>
        <Text>
          Consult a tax professional for accurate tax advice.
        </Text>
        <Copyright>
          © 2026 TaxCalculator powered by Plusgrade
        </Copyright>
      </Content>
    </FooterContainer>
  );
}


const FooterContainer = styled.footer`
    height: 120px;
  width: 100%;
  background: ${({ theme }) => theme.colors.surface};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: ${({ theme }) => theme.shadows.navbar};
  padding: ${({ theme }) => theme.spacing.md} 0;
  z-index: 100;
`;

const Content = styled.div`
//   max-width: 1024px;
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing.lg};
  text-align: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 0 ${({ theme }) => theme.spacing.md};
  }
`;

const Divider = styled.div`
  height: 1px;
  width: 60%;
  margin: 0 auto ${({ theme }) => theme.spacing.md};
  background: ${({ theme }) => theme.colors.border};
`;

const Text = styled.p`
  font-size: 0.75rem;
  margin: ${({ theme }) => theme.spacing.sm} 0;
  color: ${({ theme }) => theme.colors.text};
  opacity: 0.8;
`;

const Copyright = styled.p`
  font-size: 0.75rem;
  margin-top: ${({ theme }) => theme.spacing.sm};
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text};
`;
