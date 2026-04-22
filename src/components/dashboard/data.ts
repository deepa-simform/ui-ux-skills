import type {
  CapacityPoint,
  DepartmentPoint,
  HealthcareAnalyticsData,
} from "@/components/dashboard/types";

const DATA_SOURCE_ENV = "HEALTHCARE_ANALYTICS_API_URL";

function buildCapacityTrend(): CapacityPoint[] {
  const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return labels.map((label, index) => {
    const admissions = 118 + Math.round(Math.sin(index * 0.9) * 9) + index * 2;
    const discharges = 106 + Math.round(Math.cos(index * 0.7) * 7) + index;

    return {
      label,
      admissions,
      discharges,
    };
  });
}

function buildDepartmentOccupancy(): DepartmentPoint[] {
  return [
    { department: "Emergency", occupancyRate: 92 },
    { department: "ICU", occupancyRate: 84 },
    { department: "Surgery", occupancyRate: 78 },
    { department: "Pediatrics", occupancyRate: 66 },
    { department: "Oncology", occupancyRate: 71 },
  ];
}

function buildFallbackData(): HealthcareAnalyticsData {
  const now = new Date();

  // Temporary placeholder path: replace this fallback by setting
  // HEALTHCARE_ANALYTICS_API_URL to your backend endpoint.
  return {
    periodLabel: "Last 7 days",
    lastSyncedAt: now.toISOString(),
    metrics: [
      {
        id: "active-patients",
        label: "Active Patients",
        value: "1,284",
        delta: "+3.2%",
        trend: "up",
        insight: "Steady week-over-week intake in chronic care.",
      },
      {
        id: "avg-wait",
        label: "Avg. Wait Time",
        value: "18 min",
        delta: "-9.4%",
        trend: "down",
        insight: "Triage routing reduced queue pressure in emergency.",
      },
      {
        id: "bed-utilization",
        label: "Bed Utilization",
        value: "81%",
        delta: "+1.1%",
        trend: "up",
        insight: "High occupancy in ICU and post-op units.",
      },
      {
        id: "readmission",
        label: "30-day Readmission",
        value: "6.8%",
        delta: "-0.5%",
        trend: "down",
        insight: "Discharge planning improvements are holding.",
      },
    ],
    capacityTrend: buildCapacityTrend(),
    departmentOccupancy: buildDepartmentOccupancy(),
    queue: [
      {
        id: "q-001",
        patientCode: "PT-2041",
        department: "Emergency",
        risk: "high",
        waitMinutes: 27,
        lastUpdate: "2 min ago",
      },
      {
        id: "q-002",
        patientCode: "PT-1813",
        department: "Cardiology",
        risk: "medium",
        waitMinutes: 19,
        lastUpdate: "5 min ago",
      },
      {
        id: "q-003",
        patientCode: "PT-0972",
        department: "Oncology",
        risk: "low",
        waitMinutes: 14,
        lastUpdate: "1 min ago",
      },
      {
        id: "q-004",
        patientCode: "PT-1644",
        department: "Neurology",
        risk: "medium",
        waitMinutes: 22,
        lastUpdate: "3 min ago",
      },
      {
        id: "q-005",
        patientCode: "PT-2205",
        department: "Pediatrics",
        risk: "low",
        waitMinutes: 11,
        lastUpdate: "4 min ago",
      },
    ],
  };
}

export async function getHealthcareAnalyticsData(): Promise<HealthcareAnalyticsData> {
  const endpoint = process.env[DATA_SOURCE_ENV];

  if (!endpoint) {
    return buildFallbackData();
  }

  try {
    const response = await fetch(endpoint, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(
        `Failed to load healthcare analytics data: ${response.status}`,
      );
    }

    const payload = (await response.json()) as HealthcareAnalyticsData;
    return payload;
  } catch {
    return buildFallbackData();
  }
}
