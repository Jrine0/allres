export function Footer() {
  return (
    <footer className="py-8 px-4 bg-gray-900 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-gray-400">
          © {new Date().getFullYear()} Jitin Raju. All rights reserved.
        </p>
        <p className="text-gray-500 text-sm mt-2">
          Built with React, TypeScript, and Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
 
