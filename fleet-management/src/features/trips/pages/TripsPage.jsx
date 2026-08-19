import { Link } from "react-router";
import PageTitle from "../../../components/PageTitle";
import TripsList from "../components/TripsList";

const TripsPage = () => {
  return (
    <>
      <PageTitle title="Trips" />
      <div className="flex justify-end mb-[10px]">
        <Link to={"/trips/new"}>
          <button
            type="button"
            className="rounded-md bg-[#0077a5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#009fac] ml-auto"
          >
            Create Trip
          </button>
        </Link>
      </div>
      <TripsList />
    </>
  );
};

export default TripsPage;
