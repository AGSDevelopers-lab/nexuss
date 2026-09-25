export type Currency = "INR" | "USD" | "EUR";

export type FinancialYear =
  | "April - March"
  | "January - December";

export type PayrollCycle =
  | "Monthly"
  | "Bi-Weekly"
  | "Weekly";

export type TaxRegime =
  | "Old Regime"
  | "New Regime";

export interface FinancialSettings {
  currency: Currency;
  financialYear: FinancialYear;
  payrollCycle: PayrollCycle;

  salaryCreditDay: number;
  payrollCutoffDay: number;

  overtimeMultiplier: number;

  providentFund: boolean;
  employeeStateInsurance: boolean;
  professionalTax: boolean;
  gratuity: boolean;
  tds: boolean;

  taxRegime: TaxRegime;

  bonusEnabled: boolean;
  incentivesEnabled: boolean;

  autoGeneratePayslips: boolean;
  emailPayslips: boolean;
}