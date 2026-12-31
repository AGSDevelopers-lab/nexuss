"use client";

import { useState } from "react";
import { toast } from "sonner";

import {
  AttendanceRulesCard,
  BreakPolicyCard,
  BusinessHoursActions,
  BusinessHoursHeader,
  OfficeHoursCard,
  WorkingDaysCard,
} from "./components";

import {
  businessHours as initialBusinessHours,
} from "./constants/business-hours";

import type {
  BusinessHours,
} from "./types/business-hours";

export default function BusinessHoursPage() {
  const [settings, setSettings] =
    useState<BusinessHours>(
      initialBusinessHours,
    );

  const [savedSettings, setSavedSettings] =
    useState<BusinessHours>(
      initialBusinessHours,
    );

  const [saving, setSaving] =
    useState(false);

  const hasChanges =
    JSON.stringify(settings) !==
    JSON.stringify(savedSettings);

  const updateField = <
    K extends keyof BusinessHours,
  >(
    field: K,
    value: BusinessHours[K],
  ) => {
    setSettings((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleWorkingDayChange = (
    day: string,
    checked: boolean,
  ) => {
    setSettings((current) => {
      if (checked) {
        if (
          current.workingDays.includes(day)
        ) {
          return current;
        }

        return {
          ...current,
          workingDays: [
            ...current.workingDays,
            day,
          ],
        };
      }

      return {
        ...current,
        workingDays:
          current.workingDays.filter(
            (item) => item !== day,
          ),
      };
    });
  };

  const handleSave = () => {
    setSaving(true);

    window.setTimeout(() => {
      const nextSettings: BusinessHours = {
        ...settings,
        workingDays: [
          ...settings.workingDays,
        ],
      };

      setSavedSettings(nextSettings);
      setSettings(nextSettings);
      setSaving(false);
      toast.success("Business hours updated locally.");
    }, 400);
  };

  const handleCancel = () => {
    setSettings({
      ...savedSettings,
      workingDays: [
        ...savedSettings.workingDays,
      ],
    });
  };

  return (
    <div className="space-y-6">
      <BusinessHoursHeader
        title="Business Hours"
        description="Configure your organization's working schedule, attendance rules and break policies."
      />

      {/* Working days */}
      <WorkingDaysCard
        workingDays={settings.workingDays}
        onChange={handleWorkingDayChange}
      />

      {/* Office hours + break policy */}
      <div className="grid gap-6 lg:grid-cols-2">
        <OfficeHoursCard
          startTime={settings.startTime}
          endTime={settings.endTime}
          onStartTimeChange={(value) =>
            updateField("startTime", value)
          }
          onEndTimeChange={(value) =>
            updateField("endTime", value)
          }
        />

        <BreakPolicyCard
          lunchBreak={settings.lunchBreak}
          flexibleBreak={settings.flexibleBreak}
          onLunchBreakChange={(value) =>
            updateField("lunchBreak", value)
          }
          onFlexibleBreakChange={(value) =>
            updateField(
              "flexibleBreak",
              value,
            )
          }
        />
      </div>

      {/* Attendance rules */}
      <AttendanceRulesCard
        gracePeriod={settings.gracePeriod}
        minimumWorkingHours={
          settings.minimumWorkingHours
        }
        halfDayThreshold={
          settings.halfDayThreshold
        }
        maximumOvertime={
          settings.maximumOvertime
        }
        onChange={updateField}
      />

      <BusinessHoursActions
        hasChanges={hasChanges}
        saving={saving}
        onCancel={handleCancel}
        onSave={handleSave}
      />
    </div>
  );
}