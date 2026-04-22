export type MetricTrend = "up" | "down" | "steady";

export type HealthcareMetric = {
  id: string;
  label: string;
  value: string;
  delta: string;
  trend: MetricTrend;
  insight: string;
};

export type CapacityPoint = {
  label: string;
  admissions: number;
  discharges: number;
};

export type DepartmentPoint = {
  department: string;
  occupancyRate: number;
};

export type CareQueue = {
  id: string;
  patientCode: string;
  department: string;
  risk: "low" | "medium" | "high";
  waitMinutes: number;
  lastUpdate: string;
};

export type HealthcareAnalyticsData = {
  periodLabel: string;
  lastSyncedAt: string;
  metrics: HealthcareMetric[];
  capacityTrend: CapacityPoint[];
  departmentOccupancy: DepartmentPoint[];
  queue: CareQueue[];
};
