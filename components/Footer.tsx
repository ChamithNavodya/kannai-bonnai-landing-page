export function Footer() {
  return (
    <footer className="py-8 border-t border-gray-200 dark:border-gray-800 text-center text-sm text-gray-500">
      <div className="max-w-6xl mx-auto px-4">
        <p>&copy; {new Date().getFullYear()} Kannai Bonnai. All rights reserved.</p>
      </div>
    </footer>
  );
}
