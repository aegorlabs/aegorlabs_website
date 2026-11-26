import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import FreeDemo from './pages/FreeDemo';
import HowItWorks from './pages/HowItWorks';
import About from './pages/About';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';

// Legacy service routes redirection / backward-compatible view
import AIMachineLearning from './pages/services/AIMachineLearning';
import GenerativeAI from './pages/services/GenerativeAI';
import BlockchainWeb3 from './pages/services/BlockchainWeb3';
import CustomSoftware from './pages/services/CustomSoftware';
import CaseStudies from './pages/CaseStudies';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/free-demo" element={<FreeDemo />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/case-studies" element={<CaseStudies />} />

          {/* Service sub-routes */}
          <Route path="/services/ai-machine-learning" element={<AIMachineLearning />} />
          <Route path="/services/generative-ai" element={<GenerativeAI />} />
          <Route path="/services/blockchain-web3" element={<BlockchainWeb3 />} />
          <Route path="/services/custom-software" element={<CustomSoftware />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
