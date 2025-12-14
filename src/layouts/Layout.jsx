import React from "react";
import Navbar from "../components/Navbar";

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans selection:bg-red-500 selection:text-white">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
      <footer className="bg-gray-900 border-t border-gray-800 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500 text-sm">
          <p>
            &copy; {new Date().getFullYear()} Valorant Wiki. Data provided by
            Valorant-API.
          </p>
          <p className="mt-2">Ahmet Kemal Biliciler - 21070006001</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
