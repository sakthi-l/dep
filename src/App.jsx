import { Routes, Route,Link } from "react-router-dom"; 
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
function App(){
  return(

     <div className="min-h-screen bg-gray-200">
      <nav className="bg-black text-white flex justify-center gap-10 p-4">
        <Link to="/home" className="hover:text-blue-200">Home</Link> |{" "}
        <Link to="/about" className="hover:text-blue-200">About</Link> |{" "}
        <Link to="/contact" className="hover:text-blue-200">Contact</Link>
      </nav>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      </div>
  );
}
export default App;
