import "./globals.css";

export const metadata = {
  title: "Adyant | Project Management",
  description: "Project management app",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen flex text-sm selection:bg-blue-500/30">
        {children}
      </body>
    </html>
  );
}
