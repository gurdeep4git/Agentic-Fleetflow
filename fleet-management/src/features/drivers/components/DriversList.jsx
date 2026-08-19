import { Link } from "react-router";
import Table from "../../../components/Table";
import { useDrivers } from "../hooks/useDrivers";

const columnRenderers = {
  name: (value, row) => (
    <Link
      to={`/drivers/${row.id}`}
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

const DriversList = () => {
  const { drivers, columns, isLoading, isError } = useDrivers();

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
            to={`/drivers/${row.id}/update`}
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
      {!isLoading && !isError && drivers.length > 0 && (
        <>
          <div className="flex justify-end mb-[10px]">
            <Link to={"/drivers/create"}>
              <button
                type="button"
                className="rounded-md bg-[#0077a5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#009fac] ml-auto"
              >
                Create Driver
              </button>
            </Link>
          </div>

          <Table
            columns={enhancedColumns}
            data={drivers}
            keyExtractor={(driver) => driver.id}
          />
        </>
      )}
    </>
  );
};

export default DriversList;
