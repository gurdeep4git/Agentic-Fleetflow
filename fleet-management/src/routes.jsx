import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router";
import App from "./App";

const DashboardPage = lazy(
  () => import("./features/dashboard/pages/DashboardPage"),
);

const VehiclesPage = lazy(
  () => import("./features/vehicles/pages/VehiclesPage"),
);

const VehicleDetailsPage = lazy(
  () => import("./features/vehicles/pages/VehicleDetailsPage"),
);

const CreateVehiclePage = lazy(
  () => import("./features/vehicles/pages/CreateVehicle"),
);

const UpdateVehiclePage = lazy(
  () => import("./features/vehicles/pages/UpdateVehicle"),
);

const DriversPage = lazy(() => import("./features/drivers/pages/DriversPage"));

const DriverDetailsPage = lazy(
  () => import("./features/drivers/pages/DriverDetailsPage"),
);

const CreateDriverPage = lazy(
  () => import("./features/drivers/pages/CreateDriver"),
);

const UpdateDriverPage = lazy(
  () => import("./features/drivers/pages/UpdateDriver"),
);

const ClientsPage = lazy(() => import("./features/clients/pages/ClientsPage"));
const ClientDetailsPage = lazy(
  () => import("./features/clients/pages/ClientDetailsPage"),
);
const CreateClientPage = lazy(
  () => import("./features/clients/pages/CreateClient"),
);
const UpdateClientPage = lazy(
  () => import("./features/clients/pages/UpdateClient"),
);

const TripsPage = lazy(() => import("./features/trips/pages/TripsPage"));
const CreateTripPage = lazy(() => import("./features/trips/pages/CreateTrip"));


const ChatPage = lazy(() => import("./features/chat/pages/ChatPage"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <DashboardPage />
          </Suspense>
        ),
      },
      {
        path: "vehicles",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <VehiclesPage />
          </Suspense>
        ),
      },
      {
        path: "vehicles/:id",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <VehicleDetailsPage />
          </Suspense>
        ),
      },
      {
        path: "vehicles/new",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <CreateVehiclePage />
          </Suspense>
        ),
      },
      {
        path: "vehicles/:id/update",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <UpdateVehiclePage />
          </Suspense>
        ),
      },
      {
        path: "drivers",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <DriversPage />
          </Suspense>
        ),
      },
      {
        path: "drivers/:id",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <DriverDetailsPage />
          </Suspense>
        ),
      },
      {
        path: "drivers/create",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <CreateDriverPage />
          </Suspense>
        ),
      },
      {
        path: "drivers/:id/update",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <UpdateDriverPage />
          </Suspense>
        ),
      },
      {
        path: "clients",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <ClientsPage />
          </Suspense>
        ),
      },
      {
        path: "clients/:id",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <ClientDetailsPage />
          </Suspense>
        ),
      },
      {
        path: "clients/new",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <CreateClientPage />
          </Suspense>
        ),
      },
      {
        path: "clients/:id/update",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <UpdateClientPage />
          </Suspense>
        ),
      },
      {
        path: "trips",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <TripsPage />
          </Suspense>
        ),
      },
      {
        path: "trips/new",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <CreateTripPage />
          </Suspense>
        ),
      },
      {
        path: "chat",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <ChatPage/>
          </Suspense>
        ),
      },
    ],
  },
]);

export default router;
