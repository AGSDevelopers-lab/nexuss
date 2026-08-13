"use client";

import {
  CalendarDays,
  MoreHorizontal,
  Pencil,
  Trash2,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import type { Holiday } from "../types/holiday";

interface HolidaysTableProps {
  holidays: Holiday[];

  onEdit: (
    holiday: Holiday,
  ) => void;

  onDelete: (
    holiday: Holiday,
  ) => void;
}

const typeVariant = {
  Public: "default",
  National: "secondary",
  Festival: "outline",
  Company: "destructive",
} as const;

export function HolidaysTable({
  holidays,
  onEdit,
  onDelete,
}: HolidaysTableProps) {
  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <CardTitle>
              Holiday List
            </CardTitle>

            <p className="mt-1 text-sm text-muted-foreground">
              Organization-wide holidays and observances.
            </p>
          </div>

          <span className="shrink-0 rounded-full bg-muted px-3 py-1 text-xs font-medium">
            {holidays.length}{" "}
            {holidays.length === 1
              ? "holiday"
              : "holidays"}
          </span>
        </div>
      </CardHeader>

      <CardContent className="overflow-x-auto p-0">
        {holidays.length === 0 ? (
          <div className="p-10 text-center">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-muted">
              <CalendarDays className="h-5 w-5 text-muted-foreground" />
            </div>

            <p className="mt-3 font-medium">
              No holidays found
            </p>

            <p className="mt-1 text-sm text-muted-foreground">
              Try changing your search or filters.
            </p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">
                  Date
                </TableHead>

                <TableHead>
                  Holiday
                </TableHead>

                <TableHead>
                  Day
                </TableHead>

                <TableHead>
                  Type
                </TableHead>

                <TableHead>
                  Region
                </TableHead>

                <TableHead>
                  Status
                </TableHead>

                <TableHead className="pr-6 text-right">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {holidays.map(
                (holiday) => (
                  <TableRow
                    key={holiday.id}
                  >
                    <TableCell className="whitespace-nowrap pl-6 font-medium">
                      {holiday.date}
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                          <CalendarDays className="h-4 w-4 text-primary" />
                        </div>

                        <span className="font-medium">
                          {holiday.name}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell className="whitespace-nowrap">
                      {holiday.day}
                    </TableCell>

                    <TableCell>
                      <Badge
                        variant={
                          typeVariant[
                            holiday.type
                          ]
                        }
                      >
                        {holiday.type}
                      </Badge>
                    </TableCell>

                    <TableCell className="whitespace-nowrap">
                      {holiday.region}
                    </TableCell>

                    <TableCell>
                      <Badge
                        variant={
                          holiday.status ===
                          "Active"
                            ? "default"
                            : "secondary"
                        }
                      >
                        {holiday.status}
                      </Badge>
                    </TableCell>

                    <TableCell className="pr-6 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              aria-label={`Actions for ${holiday.name}`}
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          }
                        />

                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() =>
                              onEdit(
                                holiday,
                              )
                            }
                          >
                            <Pencil className="mr-2 h-4 w-4" />
                            Edit Holiday
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            className="text-destructive focus:text-destructive"
                            onClick={() =>
                              onDelete(
                                holiday,
                              )
                            }
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete Holiday
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ),
              )}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}