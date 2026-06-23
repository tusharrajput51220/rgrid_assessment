// seeders/employee.seeder.js
import Employee from "../models/employee.model.js";

const TOTAL_EMPLOYEES = 10000;
const BATCH_SIZE = 25000; // Perfect balance for memory and speed
const DEPARTMENTS = [
  "Engineering",
  "HR",
  "Sales",
  "Marketing",
  "Finance",
  "Operations",
  "Product",
];

const seedEmployees = async () => {
  console.log("🚀 Starting massive employee seeding (1 Million records)...");
  const startTime = Date.now();

  try {
    const existingCount = await Employee.countDocuments();
    if (existingCount > 0) {
      console.log(
        "ℹ️ Employees already exist in the database, skipping seed...",
      );
      return;
    }

    let insertedCount = 0;

    // Loop to process chunks sequentially to prevent memory overflow
    while (insertedCount < TOTAL_EMPLOYEES) {
      const batch = [];
      const currentBatchSize = Math.min(
        BATCH_SIZE,
        TOTAL_EMPLOYEES - insertedCount,
      );

      for (let i = 0; i < currentBatchSize; i++) {
        const globalIndex = insertedCount + i + 1;

        batch.push({
          employeeId: `EMP${String(globalIndex).padStart(7, "0")}`, // Yields EMP0000001, EMP0000002...
          name: `Employee FullName ${globalIndex}`,
          email: `employee.${globalIndex}@company.com`,
          department: DEPARTMENTS[globalIndex % DEPARTMENTS.length],
          hasVoted: false,
        });
      }

      // Using raw MongoDB collection operations bypassing heavy Mongoose validation hooks for raw speed
      await Employee.collection.insertMany(batch);

      insertedCount += currentBatchSize;
      const progress = ((insertedCount / TOTAL_EMPLOYEES) * 100).toFixed(1);
      console.log(
        `▓ Progress: ${progress}% (${insertedCount.toLocaleString()} / ${TOTAL_EMPLOYEES.toLocaleString()})`,
      );
    }

    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    console.log(
      `✅ Successfully seeded 1,000,000 employees in ${duration} seconds!`,
    );
  } catch (error) {
    console.error("❌ Seeder failed:", error.message);
    process.exit(1);
  }
};

export default seedEmployees;
