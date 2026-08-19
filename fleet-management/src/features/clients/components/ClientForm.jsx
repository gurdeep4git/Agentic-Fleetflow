import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { v4 as uuidv4 } from "uuid";
import { Link } from "react-router";

const clientSchema = z.object({
  name: z.string().min(1, "Client name is required"),
  phone: z.string().min(1, "Phone number is required"),
  email: z.string().email("Invalid email address").optional(),
  address: z.string().optional(),
  status: z.string().min(1, "Please select a status from the list"),
});

const ClientForm = ({ mode, defaultValues, onSubmit }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(clientSchema),
    defaultValues: defaultValues ?? {
      name: "",
      phone: "",
      email: "",
      address: "",
      status: "Active",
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
        {/* Name */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">Name</label>
          <input
            {...register("name")}
            type="text"
            placeholder="e.g. ABC Logistics"
            className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#0077a5] focus:ring-1 focus:ring-[#0077a5]"
          />
          {errors.name && <span className="text-xs text-red-500">{errors.name.message}</span>}
        </div>

        {/* Phone */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">Phone</label>
          <input
            {...register("phone")}
            type="tel"
            placeholder="e.g. 9876543210"
            className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#0077a5] focus:ring-1 focus:ring-[#0077a5]"
          />
          {errors.phone && <span className="text-xs text-red-500">{errors.phone.message}</span>}
        </div>

        {/* Email */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">Email</label>
          <input
            {...register("email")}
            type="email"
            placeholder="e.g. contact@company.com"
            className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#0077a5] focus:ring-1 focus:ring-[#0077a5]"
          />
          {errors.email && <span className="text-xs text-red-500">{errors.email.message}</span>}
        </div>

        {/* Address */}
        <div className="md:col-span-3">
          <label className="mb-2 block text-sm font-semibold text-gray-700">Address</label>
          <textarea
            {...register("address")}
            rows="3"
            placeholder="e.g. New Delhi, India"
            className="w-full resize-none rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#0077a5] focus:ring-1 focus:ring-[#0077a5]"
          />
          {errors.address && <span className="text-xs text-red-500">{errors.address.message}</span>}
        </div>

        {/* Status */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">Status</label>
          <select
            {...register("status")}
            className="w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#0077a5] focus:ring-1 focus:ring-[#0077a5]"
          >
            <option value="">Select status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Pending">Pending</option>
          </select>
          {errors.status && <span className="text-xs text-red-500">{errors.status.message}</span>}
        </div>
      </div>

      <div className="mt-8 flex justify-end gap-3 border-t border-gray-200 pt-5">
        <Link to="/clients" className="rounded-md border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50">Cancel</Link>
        <button type="submit" className="rounded-md bg-[#0077a5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#009fac]">{mode === "create" ? "Create Client" : "Update Client"}</button>
      </div>
    </form>
  );
};

export default ClientForm;
