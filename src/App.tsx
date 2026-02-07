import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { ComingSoon } from './pages/ComingSoon/ComingSoon';

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans text-navy-deep bg-white">
      <Header />
      <main className="flex-grow">
        <ComingSoon />
      </main>
      <Footer />
    </div>
  );
}

export default App;
