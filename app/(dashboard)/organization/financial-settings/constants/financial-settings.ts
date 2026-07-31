import type { FinancialSettings } from "../types/financial-settings";

export const financialSettings: FinancialSettings = {
  currency: "INR",
  financialYear: "April - March",
  payrollCycle: "Monthly",
  salaryCreditDay: 30,

  overtimeMultiplier: 1.5,

  providentFund: true,
  employeeStateInsurance: true,
  professionalTax: true,
  gratuity: true,

  autoGeneratePayslips: true,
  emailPayslips: true,
};