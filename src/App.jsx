import { Component, useEffect } from "react";
import { Routes, Route, useLocation, Link } from "react-router-dom";
import { ThemeProvider } from "./hooks/useTheme.jsx";
import Footer from "./components/Footer.jsx";
import Snow from "./components/Snow.jsx";
import Home from "./pages/Home.jsx";
import Converter from "./pages/Converter.jsx";
import Resizer from "./pages/Resizer.jsx";
import HowItWorks from "./pages/HowItWorks.jsx";
import Docs from "./pages/Docs.jsx";
import Contact from "./pages/Contact.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0); // braces: an effect must not return a value
  }, [pathname]);
  return null;
}

// if a page ever fails to render, show a message instead of a blank screen
class ErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(err) { console.error("Page error:", err); }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="crash">
        <h2>Something went wrong on this page</h2>
        <p>Please reload the page or go back to the home page.</p>
        <button onClick={() => window.location.reload()}>Reload</button>
        <Link to="/" onClick={() => this.setState({ failed: false })}>Home</Link>
      </div>
    );
  }
}

function Pages() {
  const { pathname } = useLocation();
  return (
    <ErrorBoundary key={pathname}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/converter" element={<Converter />} />
        <Route path="/resizer" element={<Resizer />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/docs" element={<Docs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </ErrorBoundary>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ScrollToTop />
      <Snow />
      <div className="page">
        <Pages />
        <Footer />
      </div>
    </ThemeProvider>
  );
}
