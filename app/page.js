import Header from '../components/Header';
import Hero from '../components/Hero';
import Story from '../components/Story';
import Studios from '../components/Studios';
import Schedule from '../components/Schedule';
import Workshops from '../components/Workshops';
import StayCafe from '../components/StayCafe';
import Visit from '../components/Visit';
import Footer from '../components/Footer';
import WhatsApp from '../components/WhatsApp';
import Motion from '../components/Motion';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Story />
        <Studios />
        <Schedule />
        <Workshops />
        <StayCafe />
        <Visit />
      </main>
      <Footer />
      <WhatsApp />
      <Motion />
    </>
  );
}
