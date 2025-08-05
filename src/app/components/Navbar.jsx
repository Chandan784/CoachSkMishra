export default function Navbar() {
  return (
    <nav className="bg-white shadow-md py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center">
          <img src="/images/logo.png" alt="Coach SK Mishra" className="h-12" />
        </div>
        <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full font-medium">
          ଫ୍ରି ରେଜିଷ୍ଟ୍ରେସନ୍ | Free Registration
        </button>
      </div>
    </nav>
  );
}
