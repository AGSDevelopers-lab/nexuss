"use client";

import { useMemo, useState } from "react";

import { getLocalTodayDisplay } from "@/lib/date-utils";

import {
  ReportHeader,
  ReportToolbar,
  ReportTable,
  ReportDialog,
} from "./components";

import { reports as initialReports } from "./constants/reports";

import type {
  Report,
  ReportCategory,
} from "./types/report";

type CategoryFilter =
  | "All Report Types"
  | ReportCategory;

type StatusFilter =
  | "All Status"
  | "Generated"
  | "Scheduled"
  | "Failed";

export default function ReportsPage() {
  const [reportList, setReportList] =
    useState<Report[]>(initialReports);

  const [search, setSearch] = useState("");

  const [category, setCategory] =
    useState<CategoryFilter>("All Report Types");

  const [status, setStatus] =
    useState<StatusFilter>("All Status");

  const filteredReports = useMemo(() => {
    return reportList.filter((report) => {
      const query = search
        .toLowerCase()
        .trim();

      const matchesSearch =
        !query ||
        report.name.toLowerCase().includes(query) ||
        report.category
          .toLowerCase()
          .includes(query) ||
        report.generatedBy
          .toLowerCase()
          .includes(query);

      const matchesCategory =
        category === "All Report Types" ||
        report.category === category;

      const matchesStatus =
        status === "All Status" ||
        report.status === status;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesStatus
      );
    });
  }, [
    reportList,
    search,
    category,
    status,
  ]);

  const handleGenerate = (data: {
    name: string;
    category: string;
    format: "PDF" | "Excel";
    fromDate?: string;
    toDate?: string;
  }) => {
    const newReport: Report = {
      id: crypto.randomUUID(),
      name: data.name,
      category: data.category as ReportCategory,
      generatedBy: "Admin",
      generatedOn: getLocalTodayDisplay(),
      status: "Generated",
      format: data.format,
    };

    setReportList((current) => [
      newReport,
      ...current,
    ]);
  };

  const handleSchedule = (data: {
    name: string;
    category: string;
    format: "PDF" | "Excel";
    fromDate?: string;
    toDate?: string;
    frequency: string;
    day: string;
    time: string;
    recipient: string;
  }) => {
    const newReport: Report = {
      id: crypto.randomUUID(),
      name: data.name,
      category: data.category as ReportCategory,
      generatedBy: "Admin",
      generatedOn: getLocalTodayDisplay(),
      status: "Scheduled",
      format: data.format,
    };

    setReportList((current) => [
      newReport,
      ...current,
    ]);
  };

  const handleDelete = (id: string) => {
    setReportList((current) =>
      current.filter(
        (report) => report.id !== id
      )
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <ReportHeader />

        <ReportDialog
          onGenerate={handleGenerate}
          onSchedule={handleSchedule}
        />
      </div>

      <ReportToolbar
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        status={status}
        onStatusChange={setStatus}
      />

      <ReportTable
        reports={filteredReports}
        onDelete={handleDelete}
      />
    </div>
  );
}