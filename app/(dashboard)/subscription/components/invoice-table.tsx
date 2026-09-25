"use client";

import {
  Download,
  Eye,
  FileText,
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import type {
  Invoice,
} from "../types/subscription";

interface InvoiceTableProps {
  invoices: Invoice[];

  onView: (
    invoice: Invoice,
  ) => void;

  onDownload: (
    invoice: Invoice,
  ) => void;
}

export function InvoiceTable({
  invoices,
  onView,
  onDownload,
}: InvoiceTableProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <div>
            <CardTitle>
              Invoices
            </CardTitle>

            <p className="mt-1 text-sm text-muted-foreground">
              Issued subscription invoices and billing documents.
            </p>
          </div>

          <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
            {invoices.length} invoices
          </span>
        </div>
      </CardHeader>

      <CardContent className="overflow-x-auto p-0">
        <Table className="min-w-200">
          <TableHeader>
            <TableRow>
              <TableHead className="pl-6">
                Invoice
              </TableHead>

              <TableHead>
                Issue Date
              </TableHead>

              <TableHead>
                Billing Period
              </TableHead>

              <TableHead>
                Amount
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
            {invoices.map(
              (invoice) => (
                <TableRow
                  key={invoice.id}
                >
                  <TableCell className="pl-6">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <FileText className="h-4 w-4" />
                      </div>

                      <div>
                        <p className="font-medium">
                          {
                            invoice.invoiceNumber
                          }
                        </p>

                        <p className="text-xs text-muted-foreground">
                          {invoice.planName}
                        </p>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    {
                      invoice.issueDate
                    }
                  </TableCell>

                  <TableCell>
                    {
                      invoice.billingPeriod
                    }
                  </TableCell>

                  <TableCell className="font-medium">
                    ₹
                    {invoice.amount.toLocaleString(
                      "en-IN",
                    )}
                  </TableCell>

                  <TableCell>
                    <Badge
                      variant={
                        invoice.status ===
                        "Paid"
                          ? "default"
                          : invoice.status ===
                              "Overdue"
                            ? "destructive"
                            : "secondary"
                      }
                    >
                      {invoice.status}
                    </Badge>
                  </TableCell>

                  <TableCell className="pr-6 text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() =>
                          onView(invoice)
                        }
                      >
                        <Eye className="h-4 w-4" />
                      </Button>

                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() =>
                          onDownload(
                            invoice,
                          )
                        }
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ),
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}