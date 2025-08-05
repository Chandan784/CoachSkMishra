export default function FeaturesSection() {
  return (
    <section className="bg-gray-100 py-16 text-center">
      <h2 className="text-3xl font-semibold mb-8">Why Choose Us</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6">
        {[
          "Experienced Faculty",
          "Regular Tests & Evaluation",
          "Comprehensive Study Material",
        ].map((text, idx) => (
          <div
            key={idx}
            className="bg-white shadow p-6 rounded hover:shadow-md transition"
          >
            <h3 className="text-xl font-bold mb-2">{text}</h3>
            <p className="text-gray-600">
              We offer industry-standard guidance to help you crack competitive
              exams.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
