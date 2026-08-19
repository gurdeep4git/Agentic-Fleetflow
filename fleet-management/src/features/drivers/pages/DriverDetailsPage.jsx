import { Link, useParams } from "react-router";
import { useDriver } from "../hooks/useDriver";
import PageTitle from "../../../components/PageTitle";

const DriverDetailsPage = () => {
  const { id } = useParams();
  const { driver, isLoading, isError } = useDriver(id);

  return (
    <div>
      <PageTitle title="Driver Details" />
      {isLoading && <p>Loading...</p>}
      {!isLoading && isError && <p>Something went wrong</p>}

      <Link
        className="font-medium text-[#0077a5] hover:text-[#009fac] hover:underline"
        to={"/drivers"}
      >
        Drivers
      </Link>
      {" "}/ {driver?.name}

      {!isLoading && !isError && driver && (
        <div className="mt-6 rounded-md border border-gray-300 bg-white p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-gray-600">Driver Name</h3>
              <p className="mt-1 text-lg font-medium text-gray-900">
                {driver.name}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-600">
                Phone Number
              </h3>
              <p className="mt-1 text-lg font-medium text-gray-900">
                {driver.phone}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-600">
                License Number
              </h3>
              <p className="mt-1 text-lg font-medium text-gray-900">
                {driver.licenseNumber}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-600">
                Joining Date
              </h3>
              <p className="mt-1 text-lg font-medium text-gray-900">
                {driver.joiningDate}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-600">
                Daily Wage
              </h3>
              <p className="mt-1 text-lg font-medium text-gray-900">
                ₹{driver.dailyWage}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-600">Status</h3>
              <p className="mt-1">
                <span className="rounded-full bg-[#8de280] px-3 py-1 text-xs font-semibold">
                  {driver.status}
                </span>
              </p>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-sm font-semibold text-gray-600">Notes</h3>
              <p className="mt-1 text-lg font-medium text-gray-900">
                {driver.notes}
              </p>
            </div>
          </div>

          <div className="mt-8 flex gap-3 border-t border-gray-200 pt-5">
            <Link
              to={`/drivers/${id}/update`}
              className="rounded-md bg-[#0077a5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#009fac]"
            >
              Edit Driver
            </Link>
            <Link
              to="/drivers"
              className="rounded-md border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Back to Drivers
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default DriverDetailsPage;
