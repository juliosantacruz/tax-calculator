import styled from "styled-components"; 
import { formatCurrency } from "../../features/tax-calculator/utils/formatters";
import { theme } from "../../styles/theme";

interface TaxVisualizerProps {
  income: number; // Salario bruto (Gross Income)
  tax: number;    // Total de impuestos pagados
}

const VisualizerContainer = styled.div`
  margin-top: ${({ theme }) => theme.spacing.lg};
  width: 100%;
`;

const LabelRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: ${({ theme }) => theme.spacing.md};
  font-size: 0.85rem;
  font-weight: 500;
`;

const ProgressBar = styled.div`
  display: flex;
  height: 28px;
  width: 100%;
  border-radius: 8px;
  overflow: hidden;
  background: ${({ theme }) => theme.colors.border};
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const NetSection = styled.div<{ percentage: number }>`
  width: ${({ percentage }) => percentage}%;
  background: ${({ theme }) => theme.colors.success};
  transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 0.7rem;
  white-space: nowrap;
`;

const TaxSection = styled.div<{ percentage: number }>`
  width: ${({ percentage }) => percentage}%;
  background: ${({ theme }) => theme.colors.error}; 
  transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 0.7rem;
  white-space: nowrap;
`;

const FooterLabel = styled.p`
  margin-top: ${({ theme }) => theme.spacing.sm};
  font-size: 0.8rem;
  text-align: center;
  color: ${({ theme }) => theme.colors.text};
  font-weight: 600;
`;

export const TaxVisualizer = ({ income, tax }: TaxVisualizerProps) => { 
  const taxPercent = income > 0 ? (tax / income) * 100 : 0;
  const netPercent = 100 - taxPercent;
  const netAmount = income - tax;

  return (
    <VisualizerContainer>
      <LabelRow>
        <span style={{ color: theme.colors.success }}>Net: {formatCurrency(netAmount)}</span>
        <span style={{ color: theme.colors.error }}>Tax: {formatCurrency(tax)}</span>
      </LabelRow>
      
      <ProgressBar>
        <NetSection percentage={netPercent} title={`Net Income: ${netPercent.toFixed(1)}%`}>
          {netPercent > 15 && `${netPercent.toFixed(0)}%`}
        </NetSection>
        <TaxSection percentage={taxPercent} title={`Total Tax: ${taxPercent.toFixed(1)}%`}>
          {taxPercent > 15 && `${taxPercent.toFixed(0)}%`}
        </TaxSection>
      </ProgressBar>

      <FooterLabel>Total Gross Income: {formatCurrency(income)}</FooterLabel>
    </VisualizerContainer>
  );
};