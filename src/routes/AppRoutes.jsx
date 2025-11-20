import { routes } from './routeList'
import { Routes, Route } from "react-router-dom";
import Main from '../layouts/Main';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Main />}>
        {routes.map((route, index) => (
          <Route key={index} path={route.path} element={route.element} />
        ))}
      </Route>
    </Routes>
  );
}

export default AppRoutes;