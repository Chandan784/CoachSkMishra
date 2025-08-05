export default function HappyVipMembers() {
  const testimonials = [
    {
      id: 1,
      title: "John's Transformation Story",
      youtubeId: "dQw4w9WgXcQ",
      memberSince: "VIP Member since 2022",
    },
    {
      id: 2,
      title: "Sarah's Success Journey",
      youtubeId: "dQw4w9WgXcQ",
      memberSince: "VIP Member since 2021",
    },
    {
      id: 3,
      title: "Mike's Breakthrough",
      youtubeId: "dQw4w9WgXcQ",
      memberSince: "VIP Member since 2023",
    },
    {
      id: 4,
      title: "Emma's Amazing Results",
      youtubeId: "dQw4w9WgXcQ",
      memberSince: "VIP Member since 2020",
    },
    {
      id: 5,
      title: "David's Life Change",
      youtubeId: "dQw4w9WgXcQ",
      memberSince: "VIP Member since 2023",
    },
    {
      id: 6,
      title: "Lisa's Incredible Progress",
      youtubeId: "dQw4w9WgXcQ",
      memberSince: "VIP Member since 2021",
    },
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-indigo-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Happy <span className="text-indigo-600">VIP Members</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hear what our VIP members have to say about their experience
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative pt-[56.25%]">
                {" "}
                {/* 16:9 Aspect Ratio */}
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${testimonial.youtubeId}`}
                  title={testimonial.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {testimonial.title}
                </h3>
                <p className="text-indigo-600 font-medium">
                  {testimonial.memberSince}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105">
            Become a VIP Member
          </button>
        </div>
      </div>
    </section>
  );
}
