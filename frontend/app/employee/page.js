"use client";

import { useQuery } from "@tanstack/react-query";

export default function Employees() {
  const fetchEmployees = async () => {
    const response = await fetch(
      "http://localhost:5000/api/v1/employee/getAllEmployees",
    );

    const result = await response.json();

    return result.data;
  };
  const { data, isLoading, error } = useQuery({
    queryKey: ["employees"],
    queryFn: fetchEmployees,
  });

  if (isLoading) return <p>Loading...</p>;

  if (error) return <p>Error</p>;

  return (
    <div>
      {data.map((employee) => (
        <p key={employee._id}>{employee.name}</p>
      ))}
    </div>
  );
}
