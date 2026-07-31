import {
  CompanyActions,
  CompanyHeader,
  CompanyInformationForm,
  CompanyLogoCard,
  ContactForm,
  RegionalSettingsForm,
  RegistrationForm,
} from "./components";

export default function CompanyProfilePage() {
  return (
    <main className="space-y-6">
      <CompanyHeader
        title="Company Profile"
        description="Manage your organization's profile, registration details, and regional settings."
      />

      <CompanyLogoCard />

      <CompanyInformationForm />

      <RegistrationForm />

      <ContactForm />

      <RegionalSettingsForm />

      <CompanyActions />
    </main>
  );
}