import { plans } from "../constants/navLinks";
import { FaCheck } from "react-icons/fa6";

function Pricing() {
    return (
        <section id="pricing" className="py-20 bg-green-50">
            <div className="max-w-5xl mx-auto px-6 lg:px-12">

                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
                        Simple, Transparent Pricing
                    </h2>
                    <p className="text-lg text-gray-600 mt-4">
                        Start free. Upgrade when you’re ready to save more.
                    </p>
                </div>

                {/* Pricing Cards */}
                <div className="grid md:grid-cols-2 gap-8">
                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`relative bg-white p-8 rounded-2xl border-2 
                ${plan.popular ? 'border-green-600 shadow-2xl' : 'border-gray-200'
                                }`}
                        >
                            {/* Most Popular Badge */}
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-green-600 text-white text-sm font-bold px-4 py-1 rounded-full">
                                    Most Popular
                                </div>
                            )}

                            {/* Plan Header */}
                            <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
                            <p className="text-gray-600 mt-2 mb-6">{plan.desc}</p>

                            {/* Price */}
                            <div className="flex items-baseline gap-1 mb-6">
                                <span className="text-5xl font-bold text-gray-900">{plan.price}</span>
                                <span className="text-gray-600">{plan.period}</span>
                            </div>

                            {/* Features */}
                            <ul className="space-y-4 mb-8">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <FaCheck className="text-green-600 mt-1 flex-shrink-0" />
                                        <span className="text-gray-700">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* CTA Button */}
                            <button className={`w-full py-3 rounded-lg font-bold transition 
              ${plan.popular
                                    ? 'bg-green-600 text-white hover:bg-green-700 shadow-lg'
                                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                                }`}>
                                {plan.cta}
                            </button>
                        </div>
                    ))}
                </div>

                {/* Trust note */}
                <p className="text-center text-gray-500 mt-10">
                    Cancel anytime. No hidden fees. CBN licensed.
                </p>

            </div>
        </section>
    )
}

export default Pricing;