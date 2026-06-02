export default function Footer() {
  return (
    <footer className="py-4 px-6 text-center text-sm text-slate-500 border-t border-slate-100">
      © {new Date().getFullYear()} CRUD Management System. All rights reserved.
    </footer>
  );
}
