"use client";

import {
  useMemo,
  useState,
} from "react";

import {
  AddHolidayDialog,
  HolidayCalendarHeader,
  HolidayToolbar,
  HolidaysTable,
} from "./components";

import {
  holidays as initialHolidays,
} from "./constants/holidays";

import type { Holiday } from "./types/holiday";

function parseHolidayDate(date: string) {
  const [day, month, year] =
    date.split(" ");

  const months: Record<
    string,
    string
  > = {
    Jan: "01",
    Feb: "02",
    Mar: "03",
    Apr: "04",
    May: "05",
    Jun: "06",
    Jul: "07",
    Aug: "08",
    Sep: "09",
    Oct: "10",
    Nov: "11",
    Dec: "12",
  };

  return new Date(
    `${year}-${months[month]}-${day}`,
  ).getTime();
}

export default function HolidayCalendarPage() {
  const [holidayList, setHolidayList] =
    useState<Holiday[]>(
      initialHolidays,
    );

  const [search, setSearch] =
    useState("");

  const [year, setYear] =
    useState("2026");

  const [type, setType] =
    useState("All Types");

  const [editingHoliday, setEditingHoliday] =
    useState<Holiday | null>(null);

  const [dialogOpen, setDialogOpen] =
    useState(false);

  const filteredHolidays =
    useMemo(() => {
      const query =
        search
          .toLowerCase()
          .trim();

      return holidayList
        .filter((holiday) => {
          const matchesSearch =
            !query ||
            holiday.name
              .toLowerCase()
              .includes(query) ||
            holiday.region
              .toLowerCase()
              .includes(query) ||
            holiday.day
              .toLowerCase()
              .includes(query);

          const matchesYear =
            holiday.date.includes(
              year,
            );

          const matchesType =
            type === "All Types" ||
            holiday.type === type;

          return (
            matchesSearch &&
            matchesYear &&
            matchesType
          );
        })
        .sort(
          (a, b) =>
            parseHolidayDate(
              a.date,
            ) -
            parseHolidayDate(
              b.date,
            ),
        );
    }, [
      holidayList,
      search,
      year,
      type,
    ]);

  const handleAddHoliday = () => {
    setEditingHoliday(null);
    setDialogOpen(true);
  };

  const handleEditHoliday = (
    holiday: Holiday,
  ) => {
    setEditingHoliday(holiday);
    setDialogOpen(true);
  };

  const handleSaveHoliday = (
    updatedHoliday: Holiday,
  ) => {
    setHolidayList(
      (currentHolidays) => {
        const exists =
          currentHolidays.some(
            (holiday) =>
              holiday.id ===
              updatedHoliday.id,
          );

        if (exists) {
          return currentHolidays.map(
            (holiday) =>
              holiday.id ===
              updatedHoliday.id
                ? updatedHoliday
                : holiday,
          );
        }

        return [
          ...currentHolidays,
          updatedHoliday,
        ];
      },
    );

    setEditingHoliday(null);
    setDialogOpen(false);
  };

  const handleDeleteHoliday = (
    holiday: Holiday,
  ) => {
    const confirmed =
      window.confirm(
        `Delete "${holiday.name}"?\n\nThis action cannot be undone.`,
      );

    if (!confirmed) {
      return;
    }

    setHolidayList(
      (currentHolidays) =>
        currentHolidays.filter(
          (item) =>
            item.id !== holiday.id,
        ),
    );
  };

  return (
    <main className="space-y-7">
      <HolidayCalendarHeader
        title="Holiday Calendar"
        description="Manage organization holidays, observances and company-wide events."
        onAddHoliday={
          handleAddHoliday
        }
      />

      <HolidayToolbar
        search={search}
        onSearchChange={setSearch}
        year={year}
        onYearChange={setYear}
        type={type}
        onTypeChange={setType}
      />

      <HolidaysTable
        holidays={filteredHolidays}
        onEdit={
          handleEditHoliday
        }
        onDelete={
          handleDeleteHoliday
        }
      />

      <AddHolidayDialog
        holiday={editingHoliday}
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open);

          if (!open) {
            setEditingHoliday(null);
          }
        }}
        onSave={handleSaveHoliday}
      />
    </main>
  );
}