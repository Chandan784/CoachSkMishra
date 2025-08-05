import {
  FaBriefcase,
  FaBuilding,
  FaUserTie,
  FaChartLine,
  FaFemale,
  FaUserClock,
  FaProjectDiagram,
  FaGraduationCap,
} from "react-icons/fa";

export default function WebinarBenefits() {
  const items = [
    {
      label: "Job Person",
      icon: <FaBriefcase size={30} className="text-blue-600 mb-2" />,
    },
    {
      label: "Business Person",
      icon: <FaBuilding size={30} className="text-purple-600 mb-2" />,
    },
    {
      label: "Professionals",
      icon: <FaUserTie size={30} className="text-indigo-600 mb-2" />,
    },
    {
      label: "Sales Person",
      icon: <FaChartLine size={30} className="text-pink-600 mb-2" />,
    },
    {
      label: "Working Women",
      icon: <FaFemale size={30} className="text-red-500 mb-2" />,
    },
    {
      label: "Retired Person",
      icon: <FaUserClock size={30} className="text-yellow-600 mb-2" />,
    },
    {
      label: "Networkers",
      icon: <FaProjectDiagram size={30} className="text-green-600 mb-2" />,
    },
    {
      label: "Students",
      icon: <FaGraduationCap size={30} className="text-orange-500 mb-2" />,
    },
  ];

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center text-gray-800">
          Attention-
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {items.map(({ label, icon }) => (
            <div
              key={label}
              className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-xl border border-gray-200 text-center hover:shadow-lg transition-all"
            >
              <div className="flex justify-center">{icon}</div>
              <p className="text-lg font-medium text-gray-800 mt-2">{label}</p>
            </div>
          ))}
        </div>

        <div className="text-center bg-gradient-to-r from-green-500 to-green-600 p-8 rounded-2xl">
          <h3 className="text-2xl font-bold mb-6 text-white">
            FREE Registration - Limited Time Only!
          </h3>
          <button className="bg-white text-green-700 hover:bg-gray-100 font-bold py-3 px-10 rounded-full text-lg transition-all transform hover:scale-105">
            Register Now
          </button>
        </div>
      </div>
    </section>
  );
}
