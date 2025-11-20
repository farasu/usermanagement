import { Outlet, Link } from "react-router-dom";
import AppRoutes from "../routes/AppRoutes";

function Main() {
  return (
    <div className="w-full">
      <div className="w-full header">
        <nav className="w-full bg-white shadow dark:bg-gray-800">
          <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center w-full p-6 capitalize dark:text-gray-300">
              <Link
                to="/users"
                className="mx-1.5 sm:mx-6"
              >
                Users
              </Link>

              <Link
                to="/tasks"
                className="mx-1.5 sm:mx-6"
              >
                Tasks
              </Link>
            </div>
          </div>
        </nav>
      </div>

      <div className="p-3 shadow border-1">
        <Outlet />
      </div>

      <div className="bg-white dark:bg-gray-900">
        <div className="container grid grid-cols-1 gap-10 px-6 py-12 mx-auto lg:grid-cols-3">
          <div>
            <p className="font-medium text-blue-500 dark:text-blue-400">
              Our locations
            </p>

            <h1 className="mt-2 text-2xl font-semibold text-gray-800 md:text-3xl dark:text-white">
              District 10, Kabul
            </h1>

            <p className="mt-3 text-gray-500 dark:text-gray-400">
              Afghanistan
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:col-span-2 sm:grid-cols-2">
            <div>
              <h2 className="font-medium text-gray-800 dark:text-white">
                Work On
              </h2>
              <p className="mt-2 text-gray-500 dark:text-gray-400">
                React <br /> Redux
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;
