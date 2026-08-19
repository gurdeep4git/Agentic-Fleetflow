import { Link, useNavigate } from "react-router";
import PageTitle from "../../../components/PageTitle";
import TripForm from "../components/TripForm";
import { useCreateTrip } from "../hooks/useCreateTrip";

const CreateTrip = () => {
  const { createTrip } = useCreateTrip();
  const navigate = useNavigate()

  const handleSubmit = (formData) => {
    createTrip(formData, {
      onSuccess: () => {
        navigate("/trips");
      },
      onError: (error) => {
        alert(error.message);
      },
    });
  };

  return (
    <>
      <PageTitle title="Create Trip" />

      <div className="mb-[15px]">
        <Link
          className="font-medium text-[#0077a5] hover:text-[#009fac] hover:underline"
          to={"/trips"}
        >
          Trips
        </Link>{" "}
        / Add
      </div>

      <TripForm mode="create" onSubmit={handleSubmit} />
    </>
  );
};

export default CreateTrip;
