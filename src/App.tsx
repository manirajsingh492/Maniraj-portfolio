import { HelmetProvider, Helmet } from 'react-helmet-async';
import CustomCursor from './components/CustomCursor';
import FloatingBackground from './components/FloatingBackground';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Certificates from './sections/Certificates';
import Experience from './sections/Experience';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

export default function App() {
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Maniraj Singh",
    "jobTitle": "AI & Machine Learning Engineer",
    "url": "https://manirajsingh.com",
    "description": "IT Student & Aspiring AI/ML Engineer building intelligent applications and modern web experiences.",
    "sameAs": [
      "https://github.com",
      "https://linkedin.com"
    ]
  };

  return (
    <HelmetProvider>
      <div className="relative min-h-screen text-[#F8FAFC] selection:bg-primary/30 selection:text-accent overflow-x-hidden font-sans">
        
        {/* SEO Metadata Setup */}
        <Helmet>
          <title>Maniraj Singh | AI & Machine Learning Engineer | Portfolio</title>
          <meta name="description" content="Official personal portfolio of Maniraj Singh. Aspiring AI & Machine Learning Engineer and Software Developer specializing in neural networks, data applications, and premium web design." />
          <meta name="keywords" content="Maniraj Singh, AI Engineer, Machine Learning, Data Science, React, TypeScript, Python, Portfolio, Developer, Kathmandu, Nepal" />
          
          {/* Open Graph / Facebook */}
          <meta property="og:type" content="website" />
          <meta property="og:url" content="https://manirajsingh.com" />
          <meta property="og:title" content="Maniraj Singh | AI & Machine Learning Engineer" />
          <meta property="og:description" content="Explore my portfolio featuring Anemia Prediction ML, AI Resume Analyzers, interactive web applications, and developer credentials." />
          <meta property="og:image" content="https://manirajsingh.com/og-image.jpg" />

          {/* Twitter */}
          <meta property="twitter:card" content="summary_large_image" />
          <meta property="twitter:url" content="https://manirajsingh.com" />
          <meta property="twitter:title" content="Maniraj Singh | AI & Machine Learning Engineer" />
          <meta property="twitter:description" content="Explore my portfolio featuring Anemia Prediction ML, AI Resume Analyzers, interactive web applications, and developer credentials." />
          <meta property="twitter:image" content="https://manirajsingh.com/og-image.jpg" />

          {/* Structured Data Schema */}
          <script type="application/ld+json">
            {JSON.stringify(schemaMarkup)}
          </script>
        </Helmet>

        {/* Premium Interactivity & Canvas particles */}
        <CustomCursor />
        <FloatingBackground />

        {/* Main Application Layout */}
        <Navbar />
        
        <main className="relative">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Certificates />
          <Experience />
          <Contact />
        </main>

        <Footer />
      </div>
    </HelmetProvider>
  );
}
