import './App.css';

import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import BookingForm from './components/BookingForm';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div>
      <Header />
      <Hero />
      <Projects />

      <section id="booking">
        <h2 className="section-title">Book a Table</h2>
        <BookingForm />
      </section>

      <Contact />

      <Footer />
    </div>
  );
}

export default App;