import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import ExecutiveCouncil from '@/components/ExecutiveCouncil';
import Ministries from '@/components/Ministries';
import Events from '@/components/Events';
import Sermons from '@/components/Sermons';
import Newsletter from '@/components/Newsletter';
import Give from '@/components/Give';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import WhatsAppFloat from '@/components/WhatsAppFloat';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <About />
        <ExecutiveCouncil />
        <Ministries />
        <Events />
        <Sermons />
        <Newsletter />
        <Give />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
      <WhatsAppFloat />
    </div>
  );
}
