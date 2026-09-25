"use client";

import {
  CreditCard,
  Eye,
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
  Payment,
} from "../types/subscription";

interface PaymentHistoryTableProps {
  payments: Payment[];

  onView: (
    payment: Payment,
  ) => void;
}

export function PaymentHistoryTable({
  payments,
  onView,
}: PaymentHistoryTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Payment History
        </CardTitle>

        <p className="mt-1 text-sm text-muted-foreground">
          Recorded subscription payments and their status.
        </p>
      </CardHeader>

      <CardContent className="overflow-x-auto p-0">
        <Table className="min-w-200">
          <TableHeader>
            <TableRow>
              <TableHead className="pl-6">
                Payment
              </TableHead>

              <TableHead>
                Date
              </TableHead>

              <TableHead>
                Method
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
            {payments.map(
              (payment) => (
                <TableRow
                  key={payment.id}
                >
                  <TableCell className="pl-6">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <CreditCard className="h-4 w-4" />
                      </div>

                      <div>
                        <p className="font-medium">
                          {
                            payment.paymentId
                          }
                        </p>

                        <p className="text-xs text-muted-foreground">
                          {
                            payment.description
                          }
                        </p>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    {payment.date}
                  </TableCell>

                  <TableCell>
                    {payment.method}
                  </TableCell>

                  <TableCell className="font-medium">
                    ₹
                    {payment.amount.toLocaleString(
                      "en-IN",
                    )}
                  </TableCell>

                  <TableCell>
                    <Badge
                      variant={
                        payment.status ===
                        "Successful"
                          ? "default"
                          : payment.status ===
                              "Failed"
                            ? "destructive"
                            : "secondary"
                      }
                    >
                      {payment.status}
                    </Badge>
                  </TableCell>

                  <TableCell className="pr-6 text-right">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() =>
                        onView(payment)
                      }
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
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