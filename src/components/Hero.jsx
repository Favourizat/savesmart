
import { heroimage } from "../constants/navLinks";

const Hero = () => {
    return (

        <section className="bg-white-50 pt-20 pb-24">
            <div className="max-w-8xl mx-auto px-6 lg:px-14 grid md:grid-cols-2 gap-12 items-center">
                {/* LEFT: TEXT */}
                <div>
                    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-right">
                        Save Money Automatically <br />
                        <span className="text-green-600">Stress-free.</span>
                    </h1>
                    <p className="text-lg text-gray-600 mt-6 mb-8 max-w-lg">
                        SaveSmart automatically rounds up your purchases and saves the spare change for you.
                        Grow your savings effortlessly —without having to think about it.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-700 transition shadow-lg hover:shadow-xl">
                            Get Started for FREE
                        </button>
                        <button className="bg-white text-green-600 px-6 py-3 rounded-lg font-bold border-2 border-green-600 hover:bg-green-50 transition">
                            Learn More
                        </button>
                    </div>
                </div>

                {/* RIGHT: IMAGE */}
                <div className="flex justify-center">
                    <div className="relative">
                        <div /*className="absolute inset-0 bg-green-400 blur3xl rounded-full" */>
                            <img
                                src={heroimage}
                                alt="SaveSmart app"
                                className="relative z-10 w-full max-w-md"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default Hero;