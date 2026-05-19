"use client";

import { DataTable, Column } from "@/components/ui/data-table";
import { Badge } from "@/components/ui/badge";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: "active" | "inactive" | "pending";
  department: string;
  joinDate: string;
}

const sampleData: User[] = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice.johnson@company.com",
    role: "Senior Developer",
    status: "active",
    department: "Engineering",
    joinDate: "2022-01-15",
  },
  {
    id: 2,
    name: "Bob Smith",
    email: "bob.smith@company.com",
    role: "Product Manager",
    status: "active",
    department: "Product",
    joinDate: "2021-06-20",
  },
  {
    id: 3,
    name: "Carol Williams",
    email: "carol.williams@company.com",
    role: "Designer",
    status: "active",
    department: "Design",
    joinDate: "2023-03-10",
  },
  {
    id: 4,
    name: "David Brown",
    email: "david.brown@company.com",
    role: "Junior Developer",
    status: "pending",
    department: "Engineering",
    joinDate: "2024-11-01",
  },
  {
    id: 5,
    name: "Emma Davis",
    email: "emma.davis@company.com",
    role: "Marketing Manager",
    status: "active",
    department: "Marketing",
    joinDate: "2020-09-12",
  },
  {
    id: 6,
    name: "Frank Miller",
    email: "frank.miller@company.com",
    role: "DevOps Engineer",
    status: "active",
    department: "Engineering",
    joinDate: "2022-07-22",
  },
  {
    id: 7,
    name: "Grace Lee",
    email: "grace.lee@company.com",
    role: "UX Researcher",
    status: "inactive",
    department: "Design",
    joinDate: "2021-11-30",
  },
  {
    id: 8,
    name: "Henry Wilson",
    email: "henry.wilson@company.com",
    role: "Sales Executive",
    status: "active",
    department: "Sales",
    joinDate: "2023-02-14",
  },
  {
    id: 9,
    name: "Ivy Martinez",
    email: "ivy.martinez@company.com",
    role: "HR Specialist",
    status: "active",
    department: "Human Resources",
    joinDate: "2022-05-18",
  },
  {
    id: 10,
    name: "Jack Taylor",
    email: "jack.taylor@company.com",
    role: "Senior Developer",
    status: "active",
    department: "Engineering",
    joinDate: "2020-03-25",
  },
  {
    id: 11,
    name: "Karen Anderson",
    email: "karen.anderson@company.com",
    role: "Content Writer",
    status: "pending",
    department: "Marketing",
    joinDate: "2024-08-05",
  },
  {
    id: 12,
    name: "Leo Thomas",
    email: "leo.thomas@company.com",
    role: "QA Engineer",
    status: "active",
    department: "Engineering",
    joinDate: "2023-09-11",
  },
  {
    id: 13,
    name: "Mia Jackson",
    email: "mia.jackson@company.com",
    role: "Graphic Designer",
    status: "active",
    department: "Design",
    joinDate: "2022-12-08",
  },
  {
    id: 14,
    name: "Noah White",
    email: "noah.white@company.com",
    role: "Data Analyst",
    status: "inactive",
    department: "Analytics",
    joinDate: "2021-04-17",
  },
  {
    id: 15,
    name: "Olivia Harris",
    email: "olivia.harris@company.com",
    role: "Customer Success Manager",
    status: "active",
    department: "Customer Success",
    joinDate: "2023-01-29",
  },
];

const columns: Column<User>[] = [
  {
    id: "id",
    header: "ID",
    accessorKey: "id",
  },
  {
    id: "name",
    header: "Name",
    accessorKey: "name",
  },
  {
    id: "email",
    header: "Email",
    accessorKey: "email",
  },
  {
    id: "role",
    header: "Role",
    accessorKey: "role",
  },
  {
    id: "status",
    header: "Status",
    accessorKey: "status",
    cell: (row) => {
      const statusColors = {
        active: "bg-green-500/10 text-green-700 hover:bg-green-500/20",
        inactive: "bg-gray-500/10 text-gray-700 hover:bg-gray-500/20",
        pending: "bg-yellow-500/10 text-yellow-700 hover:bg-yellow-500/20",
      };
      return (
        <Badge variant="outline" className={statusColors[row.status]}>
          {row.status}
        </Badge>
      );
    },
  },
  {
    id: "department",
    header: "Department",
    accessorKey: "department",
  },
  {
    id: "joinDate",
    header: "Join Date",
    accessorKey: "joinDate",
  },
];

export default function DataTableDemoPage() {
  return (
    <div className="container mx-auto py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Data Table Demo</h1>
        <p className="text-muted-foreground">
          A reusable data table component with sorting, searching, and
          pagination features built with React, TypeScript, Tailwind CSS, and
          shadcn/ui.
        </p>
      </div>

      <DataTable
        data={sampleData}
        columns={columns}
        searchPlaceholder="Search by name, email, role, or department..."
        pageSize={10}
      />

      <div className="mt-12 space-y-4">
        <h2 className="text-2xl font-semibold">Features</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>
            <strong>Sorting:</strong> Click on any column header to sort the
            data in ascending or descending order
          </li>
          <li>
            <strong>Searching:</strong> Use the search input to filter results
            across all searchable columns
          </li>
          <li>
            <strong>Pagination:</strong> Navigate through large datasets with
            easy-to-use pagination controls
          </li>
          <li>
            <strong>Custom Cell Rendering:</strong> Support for custom cell
            components (see the Status column)
          </li>
          <li>
            <strong>TypeScript:</strong> Fully typed for better developer
            experience and type safety
          </li>
          <li>
            <strong>Responsive:</strong> Works seamlessly across different
            screen sizes
          </li>
        </ul>
      </div>
    </div>
  );
}
