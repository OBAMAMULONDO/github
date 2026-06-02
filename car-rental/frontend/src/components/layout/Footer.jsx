export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} CarRental – Production-ready demo platform
      </div>
    </footer>
  );
}
