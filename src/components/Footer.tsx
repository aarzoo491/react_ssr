export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-slate-50 to-blue-50 border-t border-blue-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
              Aurora Solutions
            </h3>
            <p className="text-gray-600 text-sm">
              Delivering excellence in digital solutions and professional services.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-700 mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <a href="/" className="hover:text-blue-600 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-blue-600 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="/services" className="hover:text-blue-600 transition-colors">
                  Services
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-700 mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <a href="#" className="hover:text-blue-600 transition-colors">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-600 transition-colors">
                  Terms
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-600 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-700 mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-blue-600 hover:text-indigo-600 transition-colors">
                Twitter
              </a>
              <a href="#" className="text-blue-600 hover:text-indigo-600 transition-colors">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-blue-200 pt-8 text-center text-gray-600 text-sm">
          <p>&copy; 2026 Aurora Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
