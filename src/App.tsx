import { Routes, Route } from "react-router";
import LandingPage from "./pages/landing";
import SignIn from "./pages/auth/signIn";
import Dashboard from "./pages/home/dashboard";
import HomeLayout from "./components/layout/home-layout";
import AddCamera from "./pages/home/add-camera";
import AddWorker from "./pages/home/add-worker";
import Features from "./pages/home/features";
import Settings from "./pages/home/settings";
import CameraDetails from "./pages/home/dashboard/CameraDetails";

const App = () => {
  return (
    <Routes>
      <Route index element={<LandingPage />} />
      <Route path="/auth/sign-in" element={<SignIn />} />
      <Route path="/home" element={<HomeLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="add-camera" element={<AddCamera />} />
        <Route path="add-worker" element={<AddWorker />} />
        <Route path="features" element={<Features />} />
        <Route path="settings" element={<Settings />} />
        <Route path="camera/:id" element={<CameraDetails />} />
      </Route>
    </Routes>
  );
};

export default App;
