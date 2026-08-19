import { Link, useNavigate } from "react-router";
import PageTitle from "../../../components/PageTitle";
import ClientForm from "../components/ClientForm";
import { useCreateClient } from "../hooks/useCreateClient";

const CreateClient = () => {
  const { createClient, apiError } = useCreateClient();
  const navigate = useNavigate();

  const handleSubmit = (payload) => {
    createClient(payload, {
      onSuccess: () => {
        navigate("/clients");
      },
      onError: () => {
        alert(apiError);
      },
    });
  };

  return (
    <>
      <PageTitle title="Add Client" />

      <div className="mb-[15px]">
        <Link className="font-medium text-[#0077a5] hover:text-[#009fac] hover:underline" to={"/clients"}>
          Clients
        </Link>
        {" "}/ Add
      </div>

      <ClientForm mode="create" onSubmit={handleSubmit} />
    </>
  );
};

export default CreateClient;
