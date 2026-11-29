import "./App.css";
import { RouterProvider, createBrowserRouter } from "react-router-dom";

import { UserPage } from "@/pages/profile";
import { MainLayout } from "@/widgets/layouts";
import { RootRedirect } from "@/app/RootRedirect";
import { CheckAuth } from "@/entities/user/model/CheckAuth";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <RootRedirect /> },
      { path: "profile/:userId", element: <UserPage /> },
      {
        path: "my-audio",
        lazy: async () => {
          const { AudioPage } = await import("@/pages/music/ui/AudioPage");
          return { Component: AudioPage };
        },
      },
      {
        path: "edit",
        lazy: async () => {
          const { AdminPage } = await import("@/pages/admin/ui/AdminPage");
          return { Component: AdminPage };
        },
      },
      {
        path: "auth",
        lazy: async () => {
          const { AuthorizationPage } =
            await import("@/pages/auth/ui/AuthorizationPage");
          return { Component: AuthorizationPage };
        },
      },
      {
        path: "users",
        lazy: async () => {
          const { UsersList } =
            await import("@/pages/users/ui/UsersList");
          return { Component: UsersList };
        },
      },
      {
        path: "feed",
        lazy: async () => {
          const { FeedPage } =
            await import("@/pages/feed/ui/FeedPage");
          return { Component: FeedPage };
        },
      },
    ],
  },
]);

export const App = () => {
  CheckAuth();
  return <RouterProvider router={router} />;
};
