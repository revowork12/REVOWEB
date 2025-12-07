export default function CallToAction() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-black via-gray-900 to-black text-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-6">
          Join Us Today
        </h2>
        <p className="text-xl mb-4 text-gray-300">
          Join hundreds of food businesses already using our system to serve more customers, faster and better.
        </p>
        
        <div className="my-12">
          <h3 className="text-2xl font-display font-semibold mb-6">Get Started Today</h3>
          <p className="text-lg mb-8 text-gray-300">
            Schedule a free demo to see the system in action. No obligation, no pressure—just a clear demonstration of how we can help your business grow.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-8 sm:p-12 text-gray-800 shadow-2xl border-4 border-gray-800">
          <h3 className="text-3xl font-display font-bold text-black mb-6">Contact Us</h3>
          <p className="text-lg text-gray-600 mb-8">
            Contact information will be added here.
          </p>
          <div className="space-y-4 text-left max-w-md mx-auto">
            <div className="flex items-center space-x-3 p-4 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200">
              <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center text-cyan-400 flex-shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-semibold text-black">Revo.official1612@gmail.com</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-4 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200">
              <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center text-cyan-400 flex-shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-gray-500">Phone</p>
                <p className="font-semibold text-black">+91 9895911997</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
