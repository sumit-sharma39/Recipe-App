import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { RecipeProvider } from "./context/RecipeProvider";  // ✅ fixed
import AuthProvider from "./context/AuthContext";  
import Navbar from "./components/navbar/Navbar";
import Home from "./pages/Home";
import RecipeDetail from "./pages/Recipedetails";
import Favorites from "./pages/Favorites";
import AddRecipe from "./pages/Addrecipe";
import EditRecipe from "./pages/Editrecipe";
import Login from "./pages/Login";
import Register from "./pages/Register";
const App = () => {
  return (
    <AuthProvider>
      <RecipeProvider>
        <Router>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/recipe/:id" element={<RecipeDetail />} />
            <Route path="/register" element={<Register/>} />
            <Route path="/recipe/:id/edit" element={<EditRecipe />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/add" element={<AddRecipe />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </Router>
      </RecipeProvider>
    </AuthProvider>
  );
};

export default App;