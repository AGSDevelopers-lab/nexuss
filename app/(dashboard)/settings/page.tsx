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
    <div className="space-y-6">

      <SettingsHeader
        title="Settings"
        description="Configure organization preferences, security, integrations and system settings."
      />

      <SettingsNavigation />

      <div className="grid gap-6">

        <div id="settings-general" className="scroll-mt-6">
          <GeneralSettingsCard />
        </div>

        <div id="settings-security" className="scroll-mt-6">
          <SecuritySettingsCard />
        </div>

        <div id="settings-notifications" className="scroll-mt-6">
          <NotificationSettingsCard />
        </div>

        <div id="settings-appearance" className="scroll-mt-6">
          <AppearanceSettingsCard />
        </div>

        <div id="settings-integrations" className="scroll-mt-6">
          <IntegrationsCard />
        </div>

        <div id="settings-backup" className="scroll-mt-6">
          <BackupCard />
        </div>

        <div id="settings-api-keys" className="scroll-mt-6">
          <ApiKeysCard />
        </div>

      </div>

    </div>
  );
}