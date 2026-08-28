import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Video AI - Auto Video Generator',
  description: 'Generate professional videos automatically with AI',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="min-h-screen">
          {/* Navigation */}
          <nav className="border-b border-slate-700 bg-slate-900/50 backdrop-blur">
            <div className="max-w-7xl mx-auto px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                    <span className="text-lg font-bold">🎬</span>
                  </div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    Video AI
                  </h1>
                </div>
                <div className="text-sm text-slate-400">Auto-generate videos with AI</div>
              </div>
            </div>
          </nav>

          {/* Main content */}
          <main className="max-w-7xl mx-auto px-6 py-8">
            {children}
          </main>

          {/* Footer */}
          <footer className="border-t border-slate-700 bg-slate-900/50 mt-16">
            <div className="max-w-7xl mx-auto px-6 py-6 text-center text-sm text-slate-400">
              <p>Video AI © 2024 - MVP Release</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
