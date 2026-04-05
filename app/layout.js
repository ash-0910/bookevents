
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";
import Header from "@/components/header";


export const metadata = {
  title: "BookEvents",
  description: "Discover and create amazing events ",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      
    >
      
      <body className={`bg-linear-to-br from-gray-950 via-zinc-700 to-stone-900 text-white`}>
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {/* Header */}
            <Header />
        
        <main className="relative min-h-screen container mx-auto pt-40 md:pt-30">
          {/* Glow */}

          <div className=" -z-10 overflow-hidden absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-600/20 rounded-full blur-3xl"/>


          </div>


        <div className="relative z-10 min-h-[80vh]">
        {children}
        </div>
        {/* Footer */}
        <footer className="border-t border-gray-400/50 py-8 px-6 max-w-7xl mx-auto">
          <div className="text-sm text-gray-400">Made with love in Canada</div>

        </footer>


        </main>
        </ThemeProvider>
        
        </body>
      
    </html>
  );
}
