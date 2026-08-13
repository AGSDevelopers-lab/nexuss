import type { FinancialSettings } from "../types/financial-settings";

export const financialSettings: FinancialSettings = {
  currency: "INR",
  financialYear: "April - March",
  payrollCycle: "Monthly",

  salaryCreditDay: 30,
  payrollCutoffDay: 25,

  overtimeMultiplier: 1.5,

  providentFund: true,
  employeeStateInsurance: true,
  professionalTax: true,
  gratuity: true,
  tds: true,

  taxRegime: "New Regime",

  bonusEnabled: true,
  incentivesEnabled: true,

  autoGeneratePayslips: true,
  emailPayslips: true,
};