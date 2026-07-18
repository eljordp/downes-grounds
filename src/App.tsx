import Header from "./components/layout/Header";
import Hero from "./components/sections/Hero";
import CredentialsStrip from "./components/sections/CredentialsStrip";
import Coffee from "./components/sections/Coffee";
import Farm from "./components/sections/Farm";
import Process from "./components/sections/Process";
import Find from "./components/sections/Find";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#12211a] text-[#f0ebe0] overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <CredentialsStrip />
        <Coffee />
        <Farm />
        <Process />
        <Find />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
