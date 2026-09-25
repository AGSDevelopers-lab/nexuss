import {
  OrganizationHeader,
  SettingsCard,
} from "./components";

import { settingsNavigation } from "./constants/settings-navigation";

export default function OrganizationPage() {
  return (
    <div className="space-y-8">
      <OrganizationHeader
        title="Organization Settings"
        description="Configure your company profile, working hours and HR policies."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {settingsNavigation.map((item) => (
          <SettingsCard
            key={item.id}
            item={item}
          />
        ))}
      </div>
    </div>
  );
}