export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <img
              src="/images/logo-white.png"
              alt="Logo"
              className="h-12 mb-4"
            />
            <p className="text-gray-400">
              Transforming lives through subconscious mind programming since
              2012.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {["Home", "About", "Programs", "Testimonials", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 hover:text-white">
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Programs</h3>
            <ul className="space-y-2">
              {[
                "Subconscious Mind Mastery",
                "Wealth Mindset",
                "Relationship Alchemy",
                "Corporate Workshops",
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-white">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Contact</h3>
            <address className="text-gray-400 not-italic">
              <p>123 Mind Power Avenue</p>
              <p>Mumbai, India 400001</p>
              <p className="mt-2">info@coachskmishra.com</p>
              <p>+91 98765 43210</p>
            </address>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
          <p>
            © {new Date().getFullYear()} Coach SK Mishra. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
