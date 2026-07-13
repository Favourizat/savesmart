import { FaHeart, FaUsers, FaRocket } from 'react-icons/fa';

function About() {
    return (
        <section id="about" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">

                {/* 2 Column Layout */}
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* LEFT: TEXT */}
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
                            We’re Building a <span className="text-green-600">Saving Culture</span> in Nigeria
                        </h2>
                        <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                            SaveSmart started with one problem: Saving is hard. Between bills, transport, and "small small" spending,
                            ₦50 here and ₦100 there disappears. We thought... what if your phone could save for you?
                        </p>
                        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                            Today, we help thousands of Nigerians save automatically. No stress, no guilt, just money in your savings
                            every single day.
                        </p>

                        {/* 3 Value Props */}
                        <div className="grid sm:grid-cols-3 gap-6 mb-8">
                            <div className="flex items-start gap-3">
                                <FaHeart className="text-green-600 text-2xl mt-1 flex-shrink-0" />
                                <div>
                                    <h4 className="font-bold text-gray-900">People First</h4>
                                    <p className="text-sm text-gray-600">Your financial wellness matters</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <FaUsers className="text-green-600 text-2xl mt-1 flex-shrink-0" />
                                <div>
                                    <h4 className="font-bold text-gray-900">Community</h4>
                                    <p className="text-sm text-gray-600">Save together, grow together</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <FaRocket className="text-green-600 text-2xl mt-1 flex-shrink-0" />
                                <div>
                                    <h4 className="font-bold text-gray-900">Innovation</h4>
                                    <p className="text-sm text-gray-600">Tech that works for you</p>
                                </div>
                            </div>
                        </div>

                        <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-700 transition">
                            Meet The Team
                        </button>
                    </div>

                    {/* RIGHT: IMAGE */}
                    <div className="relative">
                        {/* Green blob background */}
                        <div className="absolute -top-10 -left-10 w-72 h-72 bg-green-200 rounded-full blur-3xl opacity-50 -z-10"></div>

                        <img
                            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800"
                            alt="SaveSmart Team"
                            className="rounded-2xl shadow-2xl"
                        />

                        {/* Floating stat card */}
                        <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border border-green-100">
                            <p className="text-3xl font-bold text-green-600">50,000+</p>
                            <p className="text-gray-600">Active Savers</p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default About;