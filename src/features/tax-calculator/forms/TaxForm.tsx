/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import styled from "styled-components";
 
import { calculateTaxes } from "../utils/calculateTaxes";
// import { TaxResults } from "../components/TaxResults";
import { formatCurrency, parseCurrencyToNumber } from "../utils/formatters";
import { Container } from "../../../shared/components/Container";
import { MainTitle } from "../../../shared/components/MainTitle";
import { ActionCTA } from "../../../shared/components/CallToAction";
import { useTaxStore } from "../../../store/TaxStore";


export function TaxForm() {
  const { fetchBrackets, isLoading, setResult, result } = useTaxStore();

  const [inputValue, setInputValue] = useState<string>("");
  const [year, setYear] = useState<number>(2022);
  const [income, setIncome] = useState<number>(0);

   
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await fetchBrackets(year);

    const brackets = useTaxStore.getState().bracketsByYear[year];

    if (!brackets) return;

    const calculation = calculateTaxes(income, brackets);
    setResult({
      ...calculation,
      grossIncome: income,
      taxesPerBand: calculation.breakdown.map(b => ({
        bracket: b.bracket,
        tax: b.taxPaid
      }))
    });


  };

  const onChangeIncome = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    const cleanValue = value.replace(/[^0-9.]/g, "");

    setInputValue(cleanValue);
    setIncome(parseCurrencyToNumber(cleanValue))
  }

  const handleReset = () => {
    setIncome(0);
    setResult(null);
  };

  const handleBlur = () => {
    if (income > 0) {
      setInputValue(formatCurrency(income));
    }
  };

  const handleFocus = () => {
    setInputValue(income === 0 ? "" : income.toString());
  };

  return (
    <>
    <Container>
      <Card>
        <Form >
          <MainTitle>Tax Calculator</MainTitle>
          <SubTitle>Instantly estimate your annual income tax based on your income and selected tax year.</SubTitle>
          <FormGroup>
            <Label>Tax Year</Label>
            <Select
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
            >
              {[2019, 2020, 2021, 2022].map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </Select>
          </FormGroup>

          <FormGroup>
            <Label>Annual Income</Label>
            <Input
              type="text"
              value={inputValue}
              onChange={onChangeIncome}
              onBlur={handleBlur}
              onFocus={handleFocus}
              placeholder="Enter annual income (e.g. $50,000)"
            />
          </FormGroup>

        </Form>
        <ButtonGroup>
          <Button onClick={handleSubmit} disabled={isLoading}>
            {isLoading ? "Calculating..." : "Calculate"}
          </Button>

          {result && (
            <ResetButton type="button" onClick={handleReset} disabled={isLoading}>
              Reset Form
            </ResetButton>
          )}
        </ButtonGroup>
      </Card>
      <Card>
        <ActionCTA icon="🤖" text="Follow as on social media @YourCalculator"   />
      </Card>
      
    </Container>
    </>
  );
}

const Card = styled.div`
  width: 100%;
  /* min-height: 100%; */
  // max-width: 480px;
  padding: ${({ theme }) => theme.spacing.lg};
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  box-shadow: ${({ theme }) => theme.shadows.main};
  display: flex;
  flex-direction: column;
  justify-content: space-between;


`;

const SubTitle = styled.p`
  /* margin-bottom: ${({ theme }) => theme.spacing.lg}; */
  text-align: center;
  color: ${({ theme }) => theme.colors.text};
`;
const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
  height: 100%;
   
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
  margin-top: ${({ theme }) => theme.spacing.xl};
`;

const Label = styled.label`
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.text};
  font-weight: 500;
`;

const Input = styled.input`
  padding: ${({ theme }) => theme.spacing.sm};
  border-radius: 6px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const Select = styled.select`
  padding: ${({ theme }) => theme.spacing.sm};
  border-radius: 6px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const Button = styled.button`
  width: 100%;
  padding: ${({ theme }) => theme.spacing.md};
  border-radius: 8px;
  border: none;
  font-weight: 600;
  cursor: pointer;
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  transition: 0.2s ease;

  &:hover {
    opacity: 0.9;
  }

  &:disabled {
    background: ${({ theme }) => theme.colors.activeBtn};
    cursor: not-allowed;
  }
`;

const ResetButton = styled.button`
  width: 100%;
  padding: ${({ theme }) => theme.spacing.md};
  border-radius: 8px;
  border: none;
  font-weight: 600;
  cursor: pointer;
  background: ${({ theme }) => theme.colors.secondary};
  color: white;
  transition: 0.2s ease;

  &:hover {
    opacity: 0.9;
  }

  &:disabled {
    background: ${({ theme }) => theme.colors.activeBtn};
    cursor: not-allowed;
  }
`;