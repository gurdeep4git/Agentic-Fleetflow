import * as z from "zod";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router";
import { useVehicleOptions } from "../../vehicles/hooks/useVehicleOptions";
import { useDriverOptions } from "../../drivers/hooks/useDriverOptions";
import { useClientOptions } from "../../clients/hooks/useClientOptions";

const tripSchema = z.object({
  tripDate: z.string().min(1, "Trip date is required"),
  vehicleId: z.string().min(1, "Vehicle is required"),
  driverId: z.string().min(1, "Driver is required"),
  clientId: z.string().min(1, "Client is required"),
  pickupLocation: z.string().min(1, "Pickup location is required"),
  destination: z.string().min(1, "Destination is required"),
  fare: z.coerce.number().min(0, "Fare must be greater than or equal to 0"),
  distance: z.coerce
    .number()
    .min(0, "Distance must be greater than or equal to 0"),
  status: z.string().min(1, "Status is required"),
  notes: z.string().optional(),
  expenses: z.array(
    z.object({
      category: z.string().min(1, "Category is required"),
      amount: z.coerce.number().min(0),
      description: z.string().optional(),
    }),
  ),
});

const TripForm = ({ mode, onSubmit }) => {
  const vehicleOptionsQuery = useVehicleOptions();
  const driverOptionsQuery = useDriverOptions();
  const clientOptionsQuery = useClientOptions();

  const isLoading =
    vehicleOptionsQuery.isLoading ||
    driverOptionsQuery.isLoading ||
    clientOptionsQuery.isLoading;

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(tripSchema),
    defaultValues: {
      tripDate: "",
      vehicleId: "",
      driverId: "",
      clientId: "",
      pickupLocation: "",
      destination: "",
      fare: 0,
      distance: 0,
      status: "Planned",
      notes: "",
      expenses: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "expenses",
  });

  const onSubmitHandler = (formData) => {
    onSubmit(formData);
  };

  return (
    <>
      {!isLoading && (
        <form onSubmit={handleSubmit(onSubmitHandler)}>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div>
              <label
                htmlFor="tripDate"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Date
              </label>
              <input
                {...register("tripDate")}
                id="tripDate"
                name="tripDate"
                type="date"
                placeholder="Date"
                className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#0077a5] focus:ring-1 focus:ring-[#0077a5]"
              />
              {errors.tripDate && (
                <span className="text-xs text-red-500">
                  {errors.tripDate.message}
                </span>
              )}
            </div>

            <div>
              <label
                htmlFor="vehicleId"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Vehicle
              </label>
              <select
                {...register("vehicleId")}
                className="w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#0077a5] focus:ring-1 focus:ring-[#0077a5]"
              >
                <option value="">Select Vehicle</option>
                {vehicleOptionsQuery.vehicleOptions.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.registrationNumber}
                  </option>
                ))}
              </select>

              {errors.vehicleId && (
                <span className="text-xs text-red-500">
                  {errors.vehicleId.message}
                </span>
              )}
            </div>

            <div>
              <label
                htmlFor="driverId"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Driver
              </label>
              <select
                {...register("driverId")}
                className="w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#0077a5] focus:ring-1 focus:ring-[#0077a5]"
              >
                <option value="">Select Driver</option>
                {driverOptionsQuery.driverOptions.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name}
                  </option>
                ))}
              </select>

              {errors.driverId && (
                <span className="text-xs text-red-500">
                  {errors.driverId.message}
                </span>
              )}
            </div>

            <div>
              <label
                htmlFor="clientId"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Client
              </label>
              <select
                {...register("clientId")}
                className="w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#0077a5] focus:ring-1 focus:ring-[#0077a5]"
              >
                <option value="">Select Client</option>
                {clientOptionsQuery.clientOptions.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name}
                  </option>
                ))}
              </select>

              {errors.clientId && (
                <span className="text-xs text-red-500">
                  {errors.clientId.message}
                </span>
              )}
            </div>

            <div>
              <label
                htmlFor="pickupLocation"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Pickup Location
              </label>
              <input
                {...register("pickupLocation")}
                id="pickupLocation"
                name="pickupLocation"
                type="text"
                placeholder="Location"
                className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#0077a5] focus:ring-1 focus:ring-[#0077a5]"
              />
              {errors.pickupLocation && (
                <span className="text-xs text-red-500">
                  {errors.pickupLocation.message}
                </span>
              )}
            </div>

            <div>
              <label
                htmlFor="destination"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Destination
              </label>
              <input
                {...register("destination")}
                id="destination"
                name="destination"
                type="text"
                placeholder="Location"
                className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#0077a5] focus:ring-1 focus:ring-[#0077a5]"
              />
              {errors.destination && (
                <span className="text-xs text-red-500">
                  {errors.destination.message}
                </span>
              )}
            </div>

            <div>
              <label
                htmlFor="fare"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Fare
              </label>
              <input
                {...register("fare", { valueAsNumber: true })}
                id="fare"
                name="fare"
                type="number"
                placeholder="Location"
                className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#0077a5] focus:ring-1 focus:ring-[#0077a5]"
              />
              {errors.fare && (
                <span className="text-xs text-red-500">
                  {errors.fare.message}
                </span>
              )}
            </div>

            <div>
              <label
                htmlFor="distance"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Distance
              </label>
              <input
                {...register("distance", { valueAsNumber: true })}
                id="distance"
                name="distance"
                type="number"
                placeholder="distance"
                className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#0077a5] focus:ring-1 focus:ring-[#0077a5]"
              />
              {errors.distance && (
                <span className="text-xs text-red-500">
                  {errors.distance.message}
                </span>
              )}
            </div>

            <div>
              <label
                htmlFor="status"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Status
              </label>

              <select
                {...register("status")}
                className="w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#0077a5] focus:ring-1 focus:ring-[#0077a5]"
              >
                <option value="">Select status</option>
                <option value="Planned">Planned</option>
                <option value="Completed">Completed</option>
              </select>

              {errors.status && (
                <span className="text-xs text-red-500">
                  {errors.status.message}
                </span>
              )}
            </div>

            {/* Notes - spans 3 columns */}
            <div className="md:col-span-3">
              <label
                htmlFor="notes"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Notes
              </label>

              <textarea
                {...register("notes")}
                rows="4"
                placeholder="Enter any additional notes..."
                className="w-full resize-none rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#0077a5] focus:ring-1 focus:ring-[#0077a5]"
              />

              {errors.notes && (
                <span className="text-xs text-red-500">
                  {errors.notes.message}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            className="rounded-md my-4 border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            onClick={() =>
              append({
                category: "",
                amount: 0,
                description: "",
              })
            }
          >
            Add Expense
          </button>

          {fields.map((field, index) => (
            <div
              key={field.id}
              className="grid grid-cols-1 gap-6 md:grid-cols-4 items-end mb-4"
            >
              <div>
                <label
                  htmlFor={`category-${index}`}
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Category
                </label>
                <select
                  id={`category-${index}`}
                  {...register(`expenses.${index}.category`)}
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#0077a5] focus:ring-1 focus:ring-[#0077a5]"
                >
                  <option value="">Select category</option>
                  <option value="FUEL">Fuel</option>
                  <option value="DRIVER_WAGE">Driver Wage</option>
                  <option value="LABOUR">Labour</option>
                  <option value="WEAR_AND_TEAR">Wear & Tear</option>
                  <option value="TOLL">Toll</option>
                  <option value="PARKING">Parking</option>
                  <option value="MAINTENANCE">Maintenance</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor={`amount-${index}`}
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Amount
                </label>
                <input
                  id={`amount-${index}`}
                  type="number"
                  placeholder="Amount"
                  className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#0077a5] focus:ring-1 focus:ring-[#0077a5]"
                  {...register(`expenses.${index}.amount`)}
                />
              </div>

              <div>
                <label
                  htmlFor={`description-${index}`}
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Description
                </label>
                <input
                  id={`description-${index}`}
                  type="text"
                  placeholder="Description"
                  className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#0077a5] focus:ring-1 focus:ring-[#0077a5]"
                  {...register(`expenses.${index}.description`)}
                />
              </div>

              <button
                type="button"
                onClick={() => remove(index)}
                className="h-[42px] w-[100px] rounded-md bg-red-50 px-4 text-sm font-semibold text-red-600 hover:bg-red-100"
              >
                Delete
              </button>
            </div>
          ))}

          {/* Actions */}
          <div className="mt-8 flex justify-end gap-3 border-t border-gray-200 pt-5">
            <Link
              to="/trips"
              className="rounded-md border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="rounded-md bg-[#0077a5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#009fac]"
            >
              {mode === "create" ? "Create Trip" : "Update Trip"}
            </button>
          </div>
        </form>
      )}
    </>
  );
};

export default TripForm;
