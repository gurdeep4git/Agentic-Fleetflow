import { Link } from "react-router";
import Table from "../../../components/Table";
import { useVehicles } from "../hooks/useVehicles";

const columnRenderers = {
  registrationNumber: (value, row) => (
    <Link
      to={`/vehicles/${row.id}`}
      className="font-medium text-[#0077a5] hover:text-[#009fac] hover:underline"
    >
      {value}
    </Link>
  ),

  status: (value) => (
    <span className="rounded-full bg-[#8de280] px-3 py-1 text-xs font-semibold">
      {value}
    </span>
  ),
};

const VehiclesList = () => {
  const { vehicles, columns, isLoading, isError } = useVehicles();

  const enhancedColumns = [
    ...columns.map((column) => ({
      ...column,
      render: columnRenderers[column.key],
    })),

    {
      key: "actions",
      header: "Actions",
      render: (_, row) => (
        <div className="flex items-center gap-3">
          <Link
            to={`/vehicles/${row.id}/update`}
            className="text-[#009fac] hover:text-[#0077a5]"
          >
            Edit
          </Link>

          <button
            type="button"
            onClick={() => handleDelete(row.id)}
            className="text-red-600 hover:text-red-800"
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  const handleDelete = (id) => {
    console.log(id);
  };

  return (
    <>
      {isLoading && <p>Loading...</p>}
      {!isLoading && isError && <p>Something went wrong</p>}
      {!isLoading && !isError && vehicles.length > 0 && (
        <>
          <div className="flex justify-end mb-[10px]">
            <Link to={"/vehicles/new"}>
              <button
                type="button"
                className="rounded-md bg-[#0077a5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#009fac] ml-auto"
              >
                Create Vehicle
              </button>
            </Link>
          </div>

          <Table
            columns={enhancedColumns}
            data={vehicles}
            keyExtractor={(vehicle) => vehicle.id}
          />
        </>
      )}
    </>
  );
};

export default VehiclesList;
