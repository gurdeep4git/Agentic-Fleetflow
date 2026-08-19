import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { v4 as uuidv4 } from "uuid";
import { Link } from "react-router";

const driverSchema = z.object({
  name: z.string().min(1, "Driver name is required"),
  phone: z
    .string()
    .min(1, "Phone number is required")
    .regex(/^\d{10}$/, "Phone number must be 10 digits"),
  licenseNumber: z.string().min(1, "License number is required"),
  joiningDate: z.string().min(1, "Joining date is required"),
  dailyWage: z.number().min(1, "Daily wage must be a positive number"),
  status: z.string().min(1, "Please select a status from the list"),
  notes: z.string().optional(),
});

const DriverForm = ({ mode, defaultValues, onSubmit }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(driverSchema),
    defaultValues: defaultValues ?? {
      name: "John Doe",
      phone: "9876543210",
      licenseNumber: "DL-0420210012345",
      joiningDate: "2022-04-15",
      dailyWage: 850,
      status: "Active",
      notes: "Experienced driver",
    },
  });

  const onSubmitHandler = (formData) => {
    const payload = {
      ...formData,
      id: mode === "create" ? uuidv4() : defaultValues.id,
    };
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit(onSubmitHandler)}>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* Driver Name */}
        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Driver Name
          </label>

          <input
            {...register("name")}
            type="text"
            placeholder="e.g. John Doe"
            className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#0077a5] focus:ring-1 focus:ring-[#0077a5]"
          />

          {errors.name && (
            <span className="text-xs text-red-500">{errors.name.message}</span>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label
            htmlFor="phone"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Phone Number
          </label>

          <input
            {...register("phone")}
            type="tel"
            placeholder="e.g. 9876543210"
            className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#0077a5] focus:ring-1 focus:ring-[#0077a5]"
          />

          {errors.phone && (
            <span className="text-xs text-red-500">{errors.phone.message}</span>
          )}
        </div>

        {/* License Number */}
        <div>
          <label
            htmlFor="licenseNumber"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            License Number
          </label>

          <input
            {...register("licenseNumber")}
            type="text"
            placeholder="e.g. DL-0420210012345"
            className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#0077a5] focus:ring-1 focus:ring-[#0077a5]"
          />

          {errors.licenseNumber && (
            <span className="text-xs text-red-500">
              {errors.licenseNumber.message}
            </span>
          )}
        </div>

        {/* Joining Date */}
        <div>
          <label
            htmlFor="joiningDate"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Joining Date
          </label>

          <input
            {...register("joiningDate")}
            type="date"
            className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#0077a5] focus:ring-1 focus:ring-[#0077a5]"
          />

          {errors.joiningDate && (
            <span className="text-xs text-red-500">
              {errors.joiningDate.message}
            </span>
          )}
        </div>

        {/* Daily Wage */}
        <div>
          <label
            htmlFor="dailyWage"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Daily Wage
          </label>

          <input
            {...register("dailyWage", { valueAsNumber: true })}
            type="number"
            placeholder="e.g. 850"
            className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#0077a5] focus:ring-1 focus:ring-[#0077a5]"
          />

          {errors.dailyWage && (
            <span className="text-xs text-red-500">
              {errors.dailyWage.message}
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
            <option value="Active">Active</option>
            <option value="On Leave">On Leave</option>
            <option value="Inactive">Inactive</option>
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
          to="/drivers"
          className="rounded-md border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </Link>
        <button
          type="submit"
          className="rounded-md bg-[#0077a5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#009fac]"
        >
          {mode === "create" ? "Create Driver" : "Update Driver"}
        </button>
      </div>
    </form>
  );
};

export default DriverForm;
