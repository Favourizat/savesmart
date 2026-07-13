
import { features } from "../constants/navLinks";

const Features = () => {
    return (
        <section id='features' className='py-20 bg-white scroll-mt-24'>
            <div className='max-w-7xl mx-auto px-6 lg:px-12'>
                {/* Header */}
                <div className='text-center mb-16'>
                    <h1 className="text-lg text-gray-600 mb-10 font-bold max-w-2xl mx-auto">Features</h1>
                    <h2 className='text-3xl md:text-5xl font-bold text-gray-900'>
                        Save Without Thinking
                    </h2>
                    <p className='text-lg text-gray-600 mt-4 max-w-2xl mx-auto'>
                        Everything you need to build savings habits that actually stick
                    </p>
                </div>

                {/* Featutes Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            href={feature.href}
                            className="bg-gray-200 p-8 rounded-2xl 
                        hover:shadow-lg hover:-translate-y-2 transition-all duration-300 border border-green-100">
                            <div className="bg-green-600 w-14 h-14 rounded-xl flex items-center justify-center mb-5
                            shadow-sm">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                {feature.title}
                            </h3>
                            <p className="text-gray-600">
                                {features.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
export default Features;