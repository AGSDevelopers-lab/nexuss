"use client";

import {
  useState,
} from "react";

import { toast } from "sonner";

import {
  CompanyActions,
  CompanyHeader,
  CompanyInformationForm,
  CompanyLogoCard,
  ContactForm,
  RegionalSettingsForm,
  RegistrationForm,
} from "./components";

import {
  companyProfile as initialCompanyProfile,
} from "./constants/company";

import type {
  CompanyProfile,
} from "./types/company";

export default function CompanyProfilePage() {
  const [
    company,
    setCompany,
  ] = useState<CompanyProfile>(
    initialCompanyProfile,
  );

  const [
    savedCompany,
    setSavedCompany,
  ] = useState<CompanyProfile>(
    initialCompanyProfile,
  );

  const [
    hasChanges,
    setHasChanges,
  ] = useState(false);

  const [
    saving,
    setSaving,
  ] = useState(false);

  const updateField = (
    field: keyof CompanyProfile,
    value: string,
  ) => {
    setCompany(
      (current) => ({
        ...current,
        [field]: value,
      }),
    );

    setHasChanges(true);
  };

  const handleLogoChange = (
    logo: string,
  ) => {
    setCompany(
      (current) => ({
        ...current,
        logo,
      }),
    );

    setHasChanges(true);
  };

  const handleLogoRemove = () => {
    setCompany(
      (current) => ({
        ...current,
        logo: undefined,
      }),
    );

    setHasChanges(true);
  };

  const handleCancel = () => {
    setCompany(savedCompany);
    setHasChanges(false);
  };

  const handleSave = () => {
    setSaving(true);

    window.setTimeout(() => {
      setSavedCompany(company);
      setCompany(company);
      setHasChanges(false);
      setSaving(false);
      toast.success("Company profile saved locally.");
    }, 400);
  };

  return (
    <div className="space-y-7">
      <CompanyHeader
        title="Company Profile"
        description="Manage your organization's profile, registration details, contact information and regional settings."
      />

      <CompanyLogoCard
        logo={company.logo}
        onLogoChange={
          handleLogoChange
        }
        onLogoRemove={
          handleLogoRemove
        }
      />

      <CompanyInformationForm
        company={company}
        onChange={updateField}
      />

      <RegistrationForm
        company={company}
        onChange={updateField}
      />

      <ContactForm
        company={company}
        onChange={updateField}
      />

      <RegionalSettingsForm
        company={company}
        onChange={updateField}
      />

      <CompanyActions
        onCancel={handleCancel}
        onSave={handleSave}
        saving={saving}
      />

      {hasChanges && (
        <p className="text-right text-xs text-muted-foreground">
          Unsaved changes
        </p>
      )}
    </div>
  );
}