import './globals.css';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import WalletProvider from './components/WalletProvider';
import ToastProvider from './components/ToastProvider';

export const metadata = {
  title: 'Mantle AI Nexus — mETH Navigator + Launchpad + AI Agents',
  description: 'Unified AI platform for mETH yield navigation, token launching, and AI agent creation on Mantle Network',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <WalletProvider>
          <ToastProvider>
            <div className="mesh-bg" />
            <Sidebar />
            <Header />
            <main className="ml-60 pt-14 min-h-screen relative z-10">
              {children}
            </main>
          </ToastProvider>
        </WalletProvider>
      </body>
    </html>
  );
}
