import EmployeeDashboard from "@/components/EmployeeDashboard";

export default function EmployeesPage() {
  return (
    <div className="flex-1 overflow-auto">
      {/* Header */}
      <header className="bg-gray-100 z-10 p-6 pt-8">
        <div className="flex items-center gap-3">
          <span className="text-[#80C342]">
            <img src="/icons/Employees.svg" className="w-[40px] h-[40px]" />
          </span>
          <h1 className="text-4xl font-semibold text-gray-800">Employees</h1>
        </div>
      </header>

      {/* Dashboard content */}
      <main className="p-6 pt-2">
        <EmployeeDashboard />
      </main>
    </div>
  );
}
