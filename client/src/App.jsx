import { Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import CreateResume from "./pages/CreateResume";
import EditResume from "./pages/EditResume";
import Home from "./pages/Home";
import MyResumes from "./pages/MyResumes";

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreateResume />} />
          <Route path="/resumes" element={<MyResumes />} />
          <Route path="/edit/:id" element={<EditResume />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
