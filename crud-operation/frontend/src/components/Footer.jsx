export default function Footer() {
  return (
    <footer className="py-4 px-6 text-center text-sm text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-700">
      © {new Date().getFullYear()} CRUD Management System. All rights reserved.
    </footer>
  );
}
