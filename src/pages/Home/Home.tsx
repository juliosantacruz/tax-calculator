import { TaxResults } from '../../features/tax-calculator/components/TaxResults';
import { TaxForm } from '../../features/tax-calculator/forms/TaxForm'
import Page from '../../shared/components/Page'
import { useTaxStore } from '../../store/TaxStore';

export default function Home() {
  const { result, isLoading } = useTaxStore();
  return (
    <Page>
      <TaxForm />
      <TaxResults result={result} isLoading={isLoading} />
    </Page>
  )
}
