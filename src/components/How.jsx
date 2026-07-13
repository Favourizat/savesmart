import { steps } from "../constants/navLinks"

const How = () => {
    return (
        <section id="how" className="py-20 bg-white">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold text-gray-900"> How SaveSmart Works </h2> <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto"> 3 simple steps to building wealth </p>
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="relative">

                    {/* Horizontal line */}
                    <div className="hidden md:block absolute top-8 left-0 right-0 h-0.5 bg-green-200 w-3/4 mx-auto"></div>

                    {/* Step cards */}
                    <div className="grid md:grid-cols-3 gap-20 relative z-10">
                        {steps.map((step, index) => (
                            <div key={index} className="text-center">
                                <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg relative">
                                    {step.icon}

                                    <div className="absolute -top-2 -right-2 bg-white text-green-600 text-sm font-bold w-8 h-8 rounded-full flex items-center justify-center border-2 border-green-600">
                                        {step.number}
                                    </div>
                                </div>

                                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                                    {step.title}
                                </h3>

                                <p>{step.desc}</p>
                            </div>
                        ))}
                    </div>

                    {/* CTA */}
                    <div className="text-center mt-16">
                        <button className="bg-green-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-700 transition shadow-lg">
                            Start Saving Today
                        </button>
                    </div>

                </div>
            </div>
        </section>
    )
}
export default How;