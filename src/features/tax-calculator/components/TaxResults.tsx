/* eslint-disable @typescript-eslint/no-explicit-any */
import styled, { keyframes } from "styled-components";
import { formatCurrency } from "../utils/formatters";
import type { TaxResultType } from "../types/TaxResult";
import { Container } from "../../../shared/components/Container";
import { MainTitle } from "../../../shared/components/MainTitle";
import { TaxVisualizer } from "../../../shared/components/TaxVisualizer";

interface Props {
  isLoading: boolean;
  result: TaxResultType | null;
};

const shimmer = keyframes`
  0% { background-position: -468px 0 }
  100% { background-position: 468px 0 }
`;

const SkeletonLine = styled.div<{ width?: string; height?: string }>`
  width: ${({ width }) => width || '100%'};
  height: ${({ height }) => height || '20px'};
  background: #f6f7f8;
  background-image: linear-gradient(to right, #f6f7f8 0%, #edeef1 20%, #f6f7f8 40%, #f6f7f8 100%);
  background-repeat: no-repeat;
  background-size: 800px 104px;
  display: inline-block;
  position: relative;
  animation: ${shimmer} 1.2s linear infinite forwards;
  border-radius: 2px;
  margin-bottom: 10px;
`;
const EmptyState = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  color: ${({ theme }) => theme.colors.secondary};
  gap: ${({ theme }) => theme.spacing.md};

  .icon { font-size: 3rem; 
    margin-bottom: ${({ theme }) => theme.spacing.md}; }
  
    p { max-width: 250px; line-height: 1.5; }

  
  span {
    font-size: 4rem;
    display: block;
    margin-bottom: 1rem;
    margin-top: ${({ theme }) => theme.spacing.md};
  }
`;

const ResultsCard = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  padding: ${({ theme }) => theme.spacing.lg};
  text-align: center;
  width: 100%; 
  max-width: 480px;   
  min-height: 450px;
  height: 100%;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    min-height: 400px; 
    max-width: 100%; 

  }
      @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    min-height: auto; 
  }
`;

const ResultItem = styled.p`
  margin: 0.5rem 0;
`;

const Divider = styled.hr`
  margin: 1.5rem 0;
  border: none;
  border-top: 1px solid #eee;
`;

const BandList = styled.ul`
  margin-top: 1rem;
  padding-left: 1rem;
  padding-right: 1rem;
  text-align: left;
  overflow-y: auto;
  max-height: 200px;
  li {
    margin-bottom: 0.5rem;
  }

   @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    max-height:100%;

  }
`;

const BandListItem = styled.li`
  display: flex;
  align-items: baseline; /* Alinea los textos por su base */
  gap: ${({ theme }) => theme.spacing.sm};
  padding: ${({ theme }) => theme.spacing.sm} 0;
  font-family: 'Roboto Mono', monospace; /* Opcional: fuente mono para números */
  color: ${({ theme }) => theme.colors.text};
`;

const BandRange = styled.span`
  flex-shrink: 0;
  font-size: 0.9rem;
`;

const Dots = styled.div`
  flex-grow: 1;
  border-bottom: 2px dotted ${({ theme }) => theme.colors.border};
  margin: 0 4px;
  position: relative;
  top: -4px; /* Ajuste fino según tu tipografía */
`;

const BandAmount = styled.strong`
  flex-shrink: 0;
  color: ${({ theme }) => theme.colors.primary};
`;

export function TaxResults({ result, isLoading }: Props) {
  return (
    <Container>
      <ResultsCard>
        <MainTitle>Calculation Details</MainTitle>

        {isLoading ? (
          <>
            <SkeletonLine width="60%" height="24px" />
            <SkeletonLine width="40%" />
            <Divider />
            <SkeletonLine height="100px" />
          </>
        ) : result ? (
          <>
            <ResultItem>
              <strong>Total Taxes:</strong> {formatCurrency(result?.totalTaxes || 0)} /{" "}
              <strong>Effective Rate:</strong> {formatCurrency((result?.effectiveRate as number) * 100) || 0}%
            </ResultItem>
            <Divider />
            <h4>Taxes Per Band</h4>
            <BandList>
              {result?.taxesPerBand?.map((item: any, index: number) => (

                <BandListItem key={index}>
                  <BandRange>
                    {formatCurrency(item.bracket.min)}
                    {" – "}
                    {item.bracket.max ? formatCurrency(item.bracket.max) : 'Over'}
                  </BandRange>

                  <Dots />

                  <BandAmount>
                    {formatCurrency(item.tax)}
                  </BandAmount>
                </BandListItem>
              ))}
            </BandList>
            <TaxVisualizer income={result?.grossIncome || 0} tax={result?.totalTaxes || 0} />
          </>
        ) : (
          <EmptyState>
            <span>📊</span>
            <p>Please enter your income and select a tax year to see the breakdown.</p>
          </EmptyState>
        )}
      </ResultsCard>
    </Container>
  );
}
