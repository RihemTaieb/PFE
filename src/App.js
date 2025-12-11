import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import Navbar from './Pages/components/Navbar';
import Population from './Pages/Demographie';
import Deces from './Pages/Deces';
import Naissance from './Pages/Naissance';
import Chomage from './Pages/Chomage';
import Économiegénérale from './Pages/Économiegénérale'
import Tourisme from './Pages/Tourisme';
import Agriculture from './Pages/Agriculture';
import Culture from './Pages/Culture';
import Éducation from './Pages/Éducation';
import Santé from './Pages/Sante';
import economie from './Pages/Économiegénérale';
function App() {
    const styles = {
    main: {
      paddingTop: "120px", // espace sous la navbar
    },
  };
  return (
    <Router>
      <Navbar />
      {/* tout le contenu sous la navbar */}
      <main style={styles.main}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/demographie/population" element={<Population />} />
          <Route path="/demographie/deces" element={<Deces />} />
          <Route path="/demographie/naissances" element={<Naissance />} />
          <Route path="/travail/chomage" element={<Chomage />} />
          <Route path="/economie/economie-generale" element={<Économiegénérale />} />
          <Route path="/activite/tourisme" element={<Tourisme />} />
          <Route path="/activite/agriculture" element={<Agriculture />} />
          <Route path="/conditions-de-vie/culture" element={<Culture />} />
          <Route path="/conditions-de-vie/education" element={<Éducation />} />
          <Route path="/conditions-de-vie/sante" element={<Santé />} />
          <Route path="/economie/economie-generale" element={<Économiegénérale />} />


        </Routes>
      </main>
    </Router>
  );
}

export default App;
