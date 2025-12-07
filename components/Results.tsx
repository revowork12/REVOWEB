export default function Results() {
  const metrics = [
    {
      value: "+45%",
      label: "Orders Per Hour",
      icon: "$",
    },
    {
      value: "99%",
      label: "Order Accuracy",
      icon: "○",
    },
    {
      value: "-60%",
      label: "Customer Wait Time",
      icon: "⏱",
    },
    {
      value: "+35%",
      label: "Staff Efficiency",
      icon: "☺",
    },
    {
      value: "4.8/5",
      label: "Customer Satisfaction",
      icon: "★",
    },
  ];

  return (
    <section id="results" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-display font-bold text-black text-center mb-4">
          Our system delivers measurable results that directly improve your bottom line.
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {metrics.map((metric, index) => (
            <div 
              key={index}
              className="bg-black text-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all hover:scale-105 border border-gray-800"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-4xl">{metric.icon}</span>
                <span className="text-2xl font-bold text-cyan-400">
                  {metric.value}
                </span>
              </div>
              <p className="text-gray-300 text-lg font-medium">{metric.label}</p>
              <div className="mt-4 h-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-400"></div>
            </div>
          ))}
        </div>

        <p className="text-xl text-center mt-12 text-black font-semibold">
          These improvements translate to higher revenue, lower costs, and happier customers who return more often.
        </p>
      </div>
    </section>
  );
}
