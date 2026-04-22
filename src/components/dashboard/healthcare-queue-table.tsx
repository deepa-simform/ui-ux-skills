import type { CareQueue } from "@/components/dashboard/types";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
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

type HealthcareQueueTableProps = {
  queue: CareQueue[];
};

function riskBadgeVariant(risk: CareQueue["risk"]): "secondary" | "outline" {
  if (risk === "high") {
    return "secondary";
  }

  return "outline";
}

export function HealthcareQueueTable({
  queue,
}: Readonly<HealthcareQueueTableProps>) {
  return (
    <Card className="glass-panel border-white/15">
      <CardHeader>
        <CardTitle>Patient Queue Monitor</CardTitle>
        <CardDescription>
          Real-time triage queue with risk-oriented prioritization.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Patient</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Risk</TableHead>
              <TableHead>Wait Time</TableHead>
              <TableHead className="text-right">Last Update</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {queue.map((entry) => (
              <TableRow key={entry.id}>
                <TableCell className="font-medium">
                  {entry.patientCode}
                </TableCell>
                <TableCell>{entry.department}</TableCell>
                <TableCell>
                  <Badge variant={riskBadgeVariant(entry.risk)}>
                    {entry.risk}
                  </Badge>
                </TableCell>
                <TableCell>{entry.waitMinutes} min</TableCell>
                <TableCell className="text-right text-muted-foreground">
                  {entry.lastUpdate}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
