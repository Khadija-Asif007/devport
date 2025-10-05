export default function Footer() {
  return (
    <footer className="text-center py-4 border-t border-gray-700 bg-[#111] text-gray-400 text-sm">
      © {new Date().getFullYear()} DevPort. Built with ❤️ using Next.js & TailwindCSS.
    </footer>
  );
}
