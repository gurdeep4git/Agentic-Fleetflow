import { Link, useNavigate, useParams } from "react-router";
import PageTitle from "../../../components/PageTitle";
import DriverForm from "../components/DriverForm";
import { useDriver } from "../hooks/useDriver";
import { useUpdateDriver } from "../hooks/useUpdateDriver";

const UpdateDriver = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { driver, isLoading, isError } = useDriver(id);
  const { updateDriver } = useUpdateDriver();

  const handleSubmit = (payload) => {
    updateDriver(
      {
        id,
        data: payload,
      },
      {
        onSuccess: () => {
          navigate("/drivers");
        },
        onError: (error) => {
          alert(error.message);
        },
      }
    );
  };

  return (
    <>
      <PageTitle title="Update Driver" />

      <div className="mb-[15px]">
        <Link
          className="font-medium text-[#0077a5] hover:text-[#009fac] hover:underline"
          to={"/drivers"}
        >
          Drivers
        </Link>
        {" "}/ Update
      </div>

      {isLoading && <p>Loading...</p>}
      {!isLoading && isError && <p>Something went wrong</p>}
      {!isLoading && !isError && driver && (
        <DriverForm
          mode="edit"
          defaultValues={driver}
          onSubmit={handleSubmit}
        />
      )}
    </>
  );
};

export default UpdateDriver;
