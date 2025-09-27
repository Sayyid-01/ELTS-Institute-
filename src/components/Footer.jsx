export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-16 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-20">
         
          <div className="md:col-span-2">
            <h3 className="text-3xl font-bold bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent mb-4">
              IELTSPro
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Transform your IELTS journey with AI-powered coaching, expert guidance, and proven strategies. Join thousands who achieved their dream scores.
            </p>
            
          </div>

      
          <div>
            <h4 className="text-xl font-semibold text-blue-400 mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li className="text-gray-300 hover:text-white cursor-pointer">About Us</li>
              <li className="text-gray-300 hover:text-white  cursor-pointer">Courses</li>
              <li className="text-gray-300 hover:text-white cursor-pointer">Mock Tests</li>
              <li className="text-gray-300 hover:text-white  cursor-pointer">Success Stories</li>
            </ul>
          </div>

          {/* support */}
          <div>
            <h4 className="text-xl font-semibold text-blue-400 mb-6">Support</h4>
            <ul className="space-y-4">
              <li className="text-gray-300 hover:text-white cursor-pointer">Help Center</li>
              <li className="text-gray-300 hover:text-white cursor-pointer">Contact Us</li>
              <li className="text-gray-300 hover:text-white  cursor-pointer">Live Chat</li>
              <li className="text-gray-300 hover:text-white  cursor-pointer">FAQ</li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} IELTSPro. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="text-gray-400 hover:text-white transition-colors cursor-pointer text-sm">Privacy Policy</span>
            <span className="text-gray-400 hover:text-white transition-colors cursor-pointer text-sm">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}