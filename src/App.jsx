// App.jsx
import React, { Suspense } from "react";
import { Routes, Route } from "react-router-dom";

// Lazy loading improves performance
const PatientDashboard = React.lazy(() =>
  import("./components/PatientDashboard")
);

const App = () => {
  return (
    <Suspense fallback={<h2>Loading...</h2>}>
      <Routes>
        {/* Patient Route */}
        <Route path="/" element={<PatientDashboard />} />
      </Routes>
    </Suspense>
  );
};

export default App;
