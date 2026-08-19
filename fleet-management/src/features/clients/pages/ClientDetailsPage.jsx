import { Link, useParams } from "react-router";
import { useClient } from "../hooks/useClient";
import PageTitle from "../../../components/PageTitle";

const ClientDetailsPage = () => {
  const { id } = useParams();
  const { client, isLoading, isError } = useClient(id);

  return (
    <div>
      <PageTitle title="Client Details" />
      {isLoading && <p>Loading...</p>}
      {!isLoading && isError && <p>Something went wrong</p>}

      <Link className="font-medium text-[#0077a5] hover:text-[#009fac] hover:underline" to={"/clients"}>
        Clients
      </Link>
      {" "}/ {client?.name}

      {!isLoading && !isError && client && (
        <div className="mt-6 rounded-md border border-gray-300 bg-white p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-gray-600">Name</h3>
              <p className="mt-1 text-lg font-medium text-gray-900">{client.name}</p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-600">Phone</h3>
              <p className="mt-1 text-lg font-medium text-gray-900">{client.phone}</p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-600">Email</h3>
              <p className="mt-1 text-lg font-medium text-gray-900">{client.email}</p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-600">Address</h3>
              <p className="mt-1 text-lg font-medium text-gray-900">{client.address}</p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-600">Status</h3>
              <p className="mt-1">
                <span className="rounded-full bg-[#8de280] px-3 py-1 text-xs font-semibold">{client.status}</span>
              </p>
            </div>
          </div>

          <div className="mt-8 flex gap-3 border-t border-gray-200 pt-5">
            <Link to={`/clients/${id}/update`} className="rounded-md bg-[#0077a5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#009fac]">Edit Client</Link>
            <Link to="/clients" className="rounded-md border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50">Back to Clients</Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClientDetailsPage;
