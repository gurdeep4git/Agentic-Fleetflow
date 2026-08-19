import { useState } from "react";
import { useTrips } from "../hooks/useTrips";

const TripsList = () => {
  const { isLoading, isError, trips } = useTrips();
  const [expandedRow, setExpandedRow] = useState(null);

  const toggleRow = (index) => {
    setExpandedRow((p) => (p === index ? null : index));
  };

  return (
    <>
      {isLoading && <p>Loading...</p>}
      {!isLoading && isError && <p>Something went wrong</p>}
      {!isLoading && !isError && trips.length > 0 && (
        <div className="w-full overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full border-separate border-spacing-0 text-left">
            <thead className="bg-[#0077a5] text-white">
              <tr>
                <th className="border-b border-r border-[#00698f] px-2 py-3 text-sm font-semibold last:border-r-0"></th>
                <th className="border-b border-r border-[#00698f] px-4 py-3 text-sm font-semibold last:border-r-0">
                  Date
                </th>
                <th className="border-b border-r border-[#00698f] px-4 py-3 text-sm font-semibold last:border-r-0">
                  Vehicle
                </th>
                <th className="border-b border-r border-[#00698f] px-4 py-3 text-sm font-semibold last:border-r-0">
                  Client
                </th>
                <th className="border-b border-r border-[#00698f] px-4 py-3 text-sm font-semibold last:border-r-0">
                  Fare
                </th>
                <th className="border-b border-r border-[#00698f] px-4 py-3 text-sm font-semibold last:border-r-0">
                  Expenses
                </th>
                <th className="border-b border-r border-[#00698f] px-4 py-3 text-sm font-semibold last:border-r-0">
                  Profit
                </th>
                <th className="border-b border-r border-[#00698f] px-4 py-3 text-sm font-semibold last:border-r-0">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>
              {trips.map((trip, index) => (
                <>
                  <tr
                    key={trip.id}
                    className="border-b border-gray-200 hover:bg-[#f0fbfc]"
                  >
                    <td className="border-b border-r border-gray-300 px-2 py-3 text-sm text-gray-700 last:border-r-0">
                      <span onClick={() => toggleRow(index)}>
                        {expandedRow === index ? "(CLOSE)" : "(OPEN)"}
                      </span>
                    </td>
                    <td className="border-b border-r border-gray-300 px-4 py-3 text-sm text-gray-700 last:border-r-0">
                      {trip.tripDate}
                    </td>
                    <td className="border-b border-r border-gray-300 px-4 py-3 text-sm text-gray-700 last:border-r-0">
                      {trip.vehicleId}
                    </td>
                    <td className="border-b border-r border-gray-300 px-4 py-3 text-sm text-gray-700 last:border-r-0">
                      {trip.clientId}
                    </td>
                    <td className="border-b border-r border-gray-300 px-4 py-3 text-sm text-gray-700 last:border-r-0">
                      {trip.fare}
                    </td>
                    <td className="border-b border-r border-gray-300 px-4 py-3 text-sm text-gray-700 last:border-r-0">
                      {trip.totalExpenses}
                    </td>
                    <td className="border-b border-r border-gray-300 px-4 py-3 text-sm text-gray-700 last:border-r-0">
                      <span className={trip.totalExpenses < trip.fare ? 'text-green-500' : 'text-red-500'}>{trip.profit}</span>
                    </td>
                    <td className="border-b border-r border-gray-300 px-4 py-3 text-sm text-gray-700 last:border-r-0">
                      {trip.status}
                    </td>
                  </tr>
                  {expandedRow === index && (
                    <tr>
                      <td className="border-b border-r border-gray-300 px-2 py-3 text-sm text-gray-700 last:border-r-0"></td>
                      <td
                        className="border-b border-r border-gray-300 px-2 py-3 text-sm text-gray-700 last:border-r-0"
                        colspan="7"
                      >
                        <div>
                          Expenses
                          <ul>
                            {trip.expenses.map((expense) => (
                              <li key={expense.id}>
                                <strong>{expense.category}</strong> -{" "}
                                {expense.amount}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
};

export default TripsList;
