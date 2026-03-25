"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCw, Database } from "lucide-react";

interface CgpaRecord {
  id: string;
  name: string;
  total_credits: number;
  current_cgpa: number;
  new_cgpa: number;
  subjects: Array<{
    credits: number;
    currentGrade: string;
    expectedGrade: string;
  }>;
  created_at: string;
}

interface RecordsTableProps {
  refreshTrigger?: number;
}

export function RecordsTable({ refreshTrigger }: RecordsTableProps) {
  const [records, setRecords] = useState<CgpaRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchRecords = async () => {
    console.log("[v0] Fetching records, refreshTrigger:", refreshTrigger);
    setLoading(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("cgpa_records")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(20);

      console.log("[v0] Fetch response - error:", error, "data count:", data?.length);
      if (error) throw error;
      setRecords(data || []);
    } catch (err) {
      console.error("[v0] Failed to fetch records:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    console.log("[v0] useEffect triggered, refreshTrigger:", refreshTrigger);
    fetchRecords();
  }, [refreshTrigger]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <Card className="border-border bg-card">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2 text-foreground">
          <Database className="h-5 w-5 text-primary" />
          Saved Records
        </CardTitle>
        <Button
          variant="outline"
          size="sm"
          onClick={fetchRecords}
          disabled={loading}
          className="border-border bg-transparent"
        >
          <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="text-center py-8 text-muted-foreground">
            Loading records...
          </div>
        ) : records.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No records found. Calculate your CGPA to save a record.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border">
                  <TableHead className="text-muted-foreground">Name</TableHead>
                  <TableHead className="text-muted-foreground">Credits</TableHead>
                  <TableHead className="text-muted-foreground">Current CGPA</TableHead>
                  <TableHead className="text-muted-foreground">New CGPA</TableHead>
                  <TableHead className="text-muted-foreground">Improvement</TableHead>
                  <TableHead className="text-muted-foreground">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {records.map((record) => {
                  const improvement = (
                    Number(record.new_cgpa) - Number(record.current_cgpa)
                  ).toFixed(3);
                  return (
                    <TableRow key={record.id} className="border-border">
                      <TableCell className="font-medium text-foreground">
                        {record.name}
                      </TableCell>
                      <TableCell className="text-foreground">
                        {record.total_credits}
                      </TableCell>
                      <TableCell className="text-foreground">
                        {Number(record.current_cgpa).toFixed(2)}
                      </TableCell>
                      <TableCell className="text-primary font-semibold">
                        {Number(record.new_cgpa).toFixed(3)}
                      </TableCell>
                      <TableCell className="text-green-500">
                        +{improvement}
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">
                        {formatDate(record.created_at)}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
