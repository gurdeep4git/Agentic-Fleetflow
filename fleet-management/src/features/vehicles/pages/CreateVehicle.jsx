import { Link, useNavigate } from "react-router";
import PageTitle from "../../../components/PageTitle";
import VehicleForm from "../components/VehicleForm";
import { useCreateVehicle } from "../hooks/useCreateVehicle";

const CreateVehicle = () => {
  const { createVehicle, apiError } = useCreateVehicle();
  const navigate = useNavigate()
  
  const handleSubmit = (payload) => {
    createVehicle(payload, {
      onSuccess: () => {
        navigate("/vehicles");
      },
      onError: () => {
        alert(apiError);
      },
    });
  };
  
  return (
    <>
      <PageTitle title="Add Vehicle" />

      <div className="mb-[15px]">
        <Link
          className="font-medium text-[#0077a5] hover:text-[#009fac] hover:underline"
          to={"/vehicles"}
        >
          Vehicles
        </Link>{" "}
        / Add
      </div>

      <VehicleForm mode="create" onSubmit={handleSubmit} />
    </>
  );
};

export default CreateVehicle;
