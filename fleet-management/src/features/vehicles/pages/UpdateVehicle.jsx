import { Link, useNavigate, useParams } from "react-router";
import PageTitle from "../../../components/PageTitle";
import VehicleForm from "../components/VehicleForm";
import { useVehicle } from "../hooks/useVehicle";
import { useUpdateVehicle } from "../hooks/useUpdateVehicle";

const UpdateVehicle = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { vehicle, isLoading, isError } = useVehicle(id);
  const { updateVehicle } = useUpdateVehicle();

  const handleSubmit = (payload) => {
    updateVehicle({
      id,
      data: payload,
    }, {
      onSuccess: () => {
        navigate("/vehicles");
      },
      onError: (error) => {
        alert(error.message);
      },
    });
  };

  return (
    <>
      <PageTitle title="Update Vehicle" />

      <div className="mb-[15px]">
        <Link
          className="font-medium text-[#0077a5] hover:text-[#009fac] hover:underline"
          to={"/vehicles"}
        >
          Vehicles
        </Link>{" "}
        / Update
      </div>

      {isLoading && <p>Loading...</p>}
      {!isLoading && isError && <p>Something went wrong</p>}
      {!isLoading && !isError && vehicle && (
        <VehicleForm
          mode="edit"
          defaultValues={vehicle}
          onSubmit={handleSubmit}
        />
      )}
    </>
  );
};

export default UpdateVehicle;
