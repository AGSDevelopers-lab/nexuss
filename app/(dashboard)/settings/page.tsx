import {
  SettingsHeader,
  SettingsNavigation,
  GeneralSettingsCard,
  SecuritySettingsCard,
  NotificationSettingsCard,
  AppearanceSettingsCard,
  IntegrationsCard,
  BackupCard,
  ApiKeysCard,
} from "./components";

export default function SettingsPage() {
  return (
    <main className="space-y-6">

      <SettingsHeader
        title="Settings"
        description="Configure organization preferences, security, integrations and system settings."
      />

      <SettingsNavigation />

      <div className="grid gap-6">

        <GeneralSettingsCard />

        <SecuritySettingsCard />

        <NotificationSettingsCard />

        <AppearanceSettingsCard />

        <IntegrationsCard />

        <BackupCard />

        <ApiKeysCard />

      </div>

    </main>
  );
}