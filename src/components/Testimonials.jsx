import { FaStar, FaQuoteLeft } from 'react-icons/fa';
import { testimonials } from "../constants/navLinks";

function Testimonials() {
    return (
        <section id="testimonials" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">

                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
                        Loved by 50,000+ Savers
                    </h2>
                    <p className="text-lg text-gray-600 mt-4">
                        Real people, real results, real money saved
                    </p>
                </div>

                {/* Testimonial Cards */}
                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="bg-green-50 p-8 rounded-2xl border-green-100 hover:shadow-lg transition relative"
                        >
                            {/* Quote Icon */}
                            <FaQuoteLeft className="text-green-200 text-4xl absolute top-6 right-6" />

                            {/* Stars */}
                            <div className="flex gap-1 mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <FaStar key={i} className="text-yellow-400" />
                                ))}
                            </div>

                            {/* Review */}
                            <p className="text-gray-700 mb-6 leading-relaxed">
                                "{testimonial.review}"
                            </p>

                            {/* Author */}
                            <div className="flex items-center gap-4">
                                <img
                                    src={testimonial.image}
                                    alt={testimonial.name}
                                    className="w-12 h-12 rounded-full object-cover"
                                />
                                <div>
                                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="text-center mt-16">
                    <button className="bg-green-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-700 transition shadow-lg">
                        Join 50,000+ Savers Today
                    </button>
                </div>

            </div>
        </section>
    )
}

export default Testimonials;