import { Search } from 'lucide-react';

const Hero = ({ onSearch }) => {
    return (
        <div className="relative overflow-hidden bg-white mb-12">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 to-purple-50 -z-10" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 mb-6">
                    Learn without <span className="text-indigo-600">limits</span>
                </h1>
                <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto mb-10">
                    Discover thousands of free courses gathered from YouTube. Master new skills in programming, design, business, and more.
                </p>

                <div className="max-w-2xl mx-auto relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                    <div className="relative flex items-center bg-white rounded-full shadow-xl p-2">
                        <Search className="h-6 w-6 text-gray-400 ml-3" />
                        <input
                            type="text"
                            placeholder="What do you want to learn today?"
                            onChange={(e) => onSearch(e.target.value)}
                            className="flex-1 px-4 py-2 outline-none text-gray-700 placeholder-gray-400 bg-transparent"
                        />
                        <button className="bg-indigo-600 text-white px-8 py-3 rounded-full font-medium hover:bg-indigo-700 transition-colors">
                            Search
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
