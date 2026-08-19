import { Link, useNavigate, useParams } from "react-router";
import PageTitle from "../../../components/PageTitle";
import ClientForm from "../components/ClientForm";
import { useClient } from "../hooks/useClient";
import { useUpdateClient } from "../hooks/useUpdateClient";

const UpdateClient = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { client, isLoading, isError } = useClient(id);
  const { updateClient } = useUpdateClient();

  const handleSubmit = (payload) => {
    updateClient({ id, data: payload }, {
      onSuccess: () => {
        navigate("/clients");
      },
      onError: (error) => {
        alert(error.message);
      },
    });
  };

  return (
    <>
      <PageTitle title="Update Client" />

      <div className="mb-[15px]">
        <Link className="font-medium text-[#0077a5] hover:text-[#009fac] hover:underline" to={"/clients"}>
          Clients
        </Link>
        {" "}/ Update
      </div>

      {isLoading && <p>Loading...</p>}
      {!isLoading && isError && <p>Something went wrong</p>}
      {!isLoading && !isError && client && (
        <ClientForm mode="edit" defaultValues={client} onSubmit={handleSubmit} />
      )}
    </>
  );
};

export default UpdateClient;
