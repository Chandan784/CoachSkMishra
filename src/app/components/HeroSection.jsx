export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-indigo-900 via-purple-900 to-blue-900 py-20 px-4 text-white overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-purple-600 rounded-full mix-blend-screen filter blur-3xl"></div>
        <div className="absolute bottom-1/3 -right-20 w-96 h-96 bg-indigo-600 rounded-full mix-blend-screen filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section 1: Main Heading */}
        <div className="text-center mb-12 px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-yellow-400">
              କଣ ଆପଣ ମଧ୍ୟ ଆପଣଙ୍କର Subconscious Mind କୁ ବ୍ୟବହାର କରି
              <br className="hidden md:block" /> ଆପଣଙ୍କର Goal Achieve କରିବା ପାଇଁ
              ଚାହାଁନ୍ତି କି ?
            </span>
          </h1>
        </div>

        {/* Section 2: Subheading */}
        <div className="text-center mb-16">
          <div className="inline-block bg-white/10 backdrop-blur-sm px-8 py-4 rounded-full border border-white/20">
            <h2 className="text-xl md:text-2xl font-medium text-yellow-300">
              Join "Power Of Subconscious Mind"{" "}
              <span className="hidden sm:inline">FREE Live Webinar (Odia)</span>
            </h2>
          </div>
        </div>

        {/* Section 3: Media Split */}
        <div className="flex flex-col lg:flex-row gap-12 items-center mb-16">
          {/* Left Side - YouTube Video (Golden Ratio Width) */}
          <div className="lg:w-[61.8%] w-full">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-[1.01] transition-all duration-300 aspect-w-16 aspect-h-9">
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 to-purple-500/20 pointer-events-none"></div>
              <iframe
                className="w-full h-full min-h-[400px]"
                src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
                title="Subconscious Mind Webinar Demo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-yellow-400 animate-pulse">
                  <svg
                    className="w-10 h-10 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M6.3 2.8L16 10 6.3 17.2V2.8z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Coach Profile (Golden Ratio Width) */}
          <div className="lg:w-[38.2%] w-full">
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20 shadow-xl">
              {/* Coach Photo (Rectangle with golden ratio) */}
              <div className="aspect-w-3 aspect-h-4 mb-6 overflow-hidden rounded-xl border-2 border-yellow-400 shadow-lg">
                <img
                  src="/coach-photo.jpg"
                  alt="Coach"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Coach Details */}
              <div className="text-center">
                <h3 className="text-3xl font-bold text-yellow-300 mb-2">
                  ସୁବାସ କୁମାର
                </h3>
                <p className="text-lg text-white/80 mb-6">
                  Mind Power Specialist
                </p>

                <div className="space-y-3 text-left">
                  <div className="flex items-center bg-white/5 px-4 py-3 rounded-lg">
                    <svg
                      className="w-6 h-6 mr-3 text-yellow-400 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span>10+ Years Coaching Experience</span>
                  </div>
                  <div className="flex items-center bg-white/5 px-4 py-3 rounded-lg">
                    <svg
                      className="w-6 h-6 mr-3 text-yellow-400 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span>50,000+ Students Trained</span>
                  </div>
                  <div className="flex items-center bg-white/5 px-4 py-3 rounded-lg">
                    <svg
                      className="w-6 h-6 mr-3 text-yellow-400 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span>Odia Language Expert</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: CTA Button */}
        <div className="text-center">
          <button className="relative overflow-hidden group bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-blue-900 px-16 py-5 rounded-full font-bold text-xl shadow-2xl transform hover:scale-105 transition-all duration-300">
            <span className="relative z-10">
              ବିନା ମୂଲ୍ୟରେ ଯୋଗଦାନ କରନ୍ତୁ | Register Now
            </span>
            <span className="absolute inset-0 bg-white/20 group-hover:bg-white/30 transition-all duration-500"></span>
          </button>
        </div>
      </div>
    </section>
  );
}
