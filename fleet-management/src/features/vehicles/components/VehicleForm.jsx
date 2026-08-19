import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { v4 as uuidv4 } from "uuid";
import { Link } from "react-router";

const vehicleSchema = z.object({
  registrationNumber: z.string().min(1, "Registration number is required"),
  make: z.string().min(1, "Make is required"),
  capacity: z.number().min(1, "Capacity is required"),
  model: z.string().min(1, "Model is required"),
  vehicleType: z
    .string()
    .min(1, { message: "Please select a country from the list" }),
  purchaseDate: z.string().min(1, { message: "Purchase Date is required" }),
  status: z
    .string()
    .min(1, { message: "Please select a status from the list" }),
  notes: z.string().optional(),
});

const VehicleForm = ({ mode, defaultValues, onSubmit }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(vehicleSchema),
    defaultValues: defaultValues ?? {
      registrationNumber: "DL01AB8584",
      vehicleType: "TRUCK",
      make: "Eicher",
      model: "Prima 4580",
      capacity: 25,
      purchaseDate: "2022-04-15",
      status: "ACTIVE",
      notes: "Long-haul transport vehicle",
    },
  });

  const onSubmitHandler = (formData) => {
    const payload = {
      ...formData,
      id: mode === "create" ? uuidv4() : defaultValues.id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit(onSubmitHandler)}>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* Registration Number */}
        <div>
          <label
            htmlFor="registrationNumber"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Registration Number
          </label>

          <input
            {...register("registrationNumber")}
            type="text"
            placeholder="e.g. DL01AB1234"
            className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#0077a5] focus:ring-1 focus:ring-[#0077a5]"
          />

          {errors.registrationNumber && (
            <span className="text-xs text-red-500">
              {errors.registrationNumber.message}
            </span>
          )}
        </div>

        {/* Vehicle Type */}
        <div>
          <label
            htmlFor="vehicleType"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Vehicle Type
          </label>

          <select
            {...register("vehicleType")}
            className="w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#0077a5] focus:ring-1 focus:ring-[#0077a5]"
          >
            <option value="">Select vehicle type</option>
            <option value="TRUCK">Truck</option>
            <option value="VAN">Van</option>
            <option value="CAR">Car</option>
          </select>
          {errors.vehicleType && (
            <span className="text-xs text-red-500">
              {errors.vehicleType.message}
            </span>
          )}
        </div>

        {/* Make */}
        <div>
          <label
            htmlFor="make"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Make
          </label>

          <input
            {...register("make")}
            type="text"
            placeholder="e.g. Tata"
            className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#0077a5] focus:ring-1 focus:ring-[#0077a5]"
          />
          {errors.make && (
            <span className="text-xs text-red-500">{errors.make.message}</span>
          )}
        </div>

        {/* Model */}
        <div>
          <label
            htmlFor="model"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Model
          </label>

          <input
            {...register("model")}
            type="text"
            placeholder="e.g. Prima 4025"
            className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#0077a5] focus:ring-1 focus:ring-[#0077a5]"
          />
          {errors.model && (
            <span className="text-xs text-red-500">{errors.model.message}</span>
          )}
        </div>

        {/* Capacity */}
        <div>
          <label
            htmlFor="capacity"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Capacity (Tons)
          </label>

          <input
            {...register("capacity", { valueAsNumber: true })}
            type="number"
            placeholder="e.g. 25"
            className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#0077a5] focus:ring-1 focus:ring-[#0077a5]"
          />
          {errors.capacity && (
            <span className="text-xs text-red-500">
              {errors.capacity.message}
            </span>
          )}
        </div>

        {/* Purchase Date */}
        <div>
          <label
            htmlFor="purchaseDate"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Purchase Date
          </label>

          <input
            {...register("purchaseDate")}
            type="date"
            className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#0077a5] focus:ring-1 focus:ring-[#0077a5]"
          />
          {errors.purchaseDate && (
            <span className="text-xs text-red-500">
              {errors.purchaseDate.message}
            </span>
          )}
        </div>

        {/* Status */}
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
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
            <option value="MAINTENANCE">Maintenance</option>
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
            <span className="text-xs text-red-500">{errors.notes.message}</span>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-8 flex justify-end gap-3 border-t border-gray-200 pt-5">
        <Link
          to="/vehicles"
          className="rounded-md border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </Link>
        <button
          type="submit"
          className="rounded-md bg-[#0077a5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#009fac]"
        >
          {mode === "create" ? "Create Vehicle" : "Update Vehicle"}
        </button>
      </div>
    </form>
  );
};

export default VehicleForm;
