import styled from "styled-components";

interface ActionCTAProps {
  icon?: string;
  text: string; 
}

const CTAContainer = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.sm};
  height: 60px;
  width: 100%;
  margin-top: ${({ theme }) => theme.spacing.lg};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px dashed ${({ theme }) => theme.colors.primary};
  border-radius: 8px;
  color: ${({ theme }) => theme.colors.primary};
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.2s ease-in-out;
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.primary}10;
    border-style: solid;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  }

  .cta-icon {
    font-size: 1.2rem;
  }
`;

export const ActionCTA = ({ icon = "📈", text  }: ActionCTAProps) => {
  return (
    <CTAContainer >
      <span className="cta-icon">{icon}</span>
      {text}
    </CTAContainer>
  );
};