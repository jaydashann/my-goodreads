import { Route } from "react-router-dom";
import Login from "./pages/auth/login";
import Dashboard from "./pages/dashboard";
import YourBooks from "./pages/your-books";
import ReactRouter from "./router/router";
// export default function App() {
//   return <Dashboard />;
// }

export const App = ReactRouter(
  <>
    <Route path="" element={<Login />} />
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/profile" element={<YourBooks />} />
  </>,
);
