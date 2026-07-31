export interface FinancialSettings {
  currency: string;
  financialYear: string;
  payrollCycle: string;
  salaryCreditDay: number;

  overtimeMultiplier: number;

  providentFund: boolean;
  employeeStateInsurance: boolean;
  professionalTax: boolean;
  gratuity: boolean;

  autoGeneratePayslips: boolean;
  emailPayslips: boolean;
}