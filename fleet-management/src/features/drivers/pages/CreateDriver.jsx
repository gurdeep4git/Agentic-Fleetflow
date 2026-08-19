import { Link, useNavigate } from "react-router";
import PageTitle from "../../../components/PageTitle";
import DriverForm from "../components/DriverForm";
import { useCreateDriver } from "../hooks/useCreateDriver";

const CreateDriver = () => {
  const { createDriver, apiError } = useCreateDriver();
  const navigate = useNavigate();

  const handleSubmit = (payload) => {
    createDriver(payload, {
      onSuccess: () => {
        navigate("/drivers");
      },
      onError: () => {
        alert(apiError);
      },
    });
  };

  return (
    <>
      <PageTitle title="Add Driver" />

      <div className="mb-[15px]">
        <Link
          className="font-medium text-[#0077a5] hover:text-[#009fac] hover:underline"
          to={"/drivers"}
        >
          Drivers
        </Link>
        {" "}/ Add
      </div>

      <DriverForm mode="create" onSubmit={handleSubmit} />
    </>
  );
};

export default CreateDriver;
