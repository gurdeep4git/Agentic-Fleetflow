import { Link, useParams } from "react-router";
import { useVehicle } from "../hooks/useVehicle";
import PageTitle from "../../../components/PageTitle";

const VehicleDetailsPage = () => {
  const { id } = useParams();
  const { vehicle, isLoading, isError } = useVehicle(id);

  return (
    <div>
      <PageTitle title="Vehicle Details" />
      {isLoading && <p>Loading...</p>}
      {!isLoading && isError && <p>Something went wrong</p>}
      <Link
        className="font-medium text-[#0077a5] hover:text-[#009fac] hover:underline"
        to={"/vehicles"}
      >
        Vehicles
      </Link>{" "}
      / {vehicle?.registrationNumber}
      {!isLoading && !isError && vehicle && (
        <div className="mt-6 rounded-md border border-gray-300 bg-white p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-gray-600">
                Registration Number
              </h3>
              <p className="mt-1 text-lg font-medium text-gray-900">
                {vehicle.registrationNumber}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-600">
                Vehicle Type
              </h3>
              <p className="mt-1 text-lg font-medium text-gray-900">
                {vehicle.vehicleType}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-600">Make</h3>
              <p className="mt-1 text-lg font-medium text-gray-900">
                {vehicle.make}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-600">Model</h3>
              <p className="mt-1 text-lg font-medium text-gray-900">
                {vehicle.model}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-600">
                Capacity (Tons)
              </h3>
              <p className="mt-1 text-lg font-medium text-gray-900">
                {vehicle.capacity}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-600">
                Purchase Date
              </h3>
              <p className="mt-1 text-lg font-medium text-gray-900">
                {vehicle.purchaseDate}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-600">Status</h3>
              <p className="mt-1">
                <span className="rounded-full bg-[#8de280] px-3 py-1 text-xs font-semibold">
                  {vehicle.status}
                </span>
              </p>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-sm font-semibold text-gray-600">Notes</h3>
              <p className="mt-1 text-lg font-medium text-gray-900">
                {vehicle.notes}
              </p>
            </div>
          </div>

          <div className="mt-8 flex gap-3 border-t border-gray-200 pt-5">
            <Link
              to={`/vehicles/${id}/update`}
              className="rounded-md bg-[#0077a5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#009fac]"
            >
              Edit Vehicle
            </Link>
            <Link
              to="/vehicles"
              className="rounded-md border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Back to Vehicles
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default VehicleDetailsPage;
