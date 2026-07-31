import {
  BenefitsSettingsCard,
  FinancialSettingsActions,
  FinancialSettingsHeader,
  PayrollSettingsCard,
  PayslipSettingsCard,
  TaxationSettingsCard,
} from "./components";

export default function FinancialSettingsPage() {
  return (
    <main className="space-y-6">
      <FinancialSettingsHeader
        title="Financial Settings"
        description="Configure payroll, taxation, employee benefits and payslip preferences."
      />

      <PayrollSettingsCard />

      <TaxationSettingsCard />

      <BenefitsSettingsCard />

      <PayslipSettingsCard />

      <FinancialSettingsActions />
    </main>
  );
}