import { useState } from 'react';
import axios from 'axios';
import api from '../api/axios';
import Navbar from '../components/Navbar';
import { Plus, Youtube, Save, Loader2 } from 'lucide-react';

const Admin = () => {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        videoUrl: '',
        image: '',
        price: 0,
        quantity: 1,
        category: 'Programming'
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    // YouTube Search State
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [searching, setSearching] = useState(false);
    const YOUTUBE_API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        try {
            // Ensure price/quantity are numbers
            const payload = {
                ...formData,
                price: Number(formData.price),
                quantity: Number(formData.quantity)
            };
            await api.post('/products', payload);
            setMessage('Course created successfully!');
            setFormData({
                name: '',
                description: '',
                videoUrl: '',
                image: '',
                price: 0,
                quantity: 1,
                category: 'Programming'
            });
        } catch (error) {
            console.error(error);
            setMessage('Error creating course. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const searchYouTube = async () => {
        if (!searchQuery) return;
        setSearching(true);
        try {
            // This is a direct call to YouTube Data API. 
            // If the user doesn't have a key, this will fail. 
            // For demo purposes, we can simulate or try real request.
            // Real request:
            const response = await axios.get(`https://www.googleapis.com/youtube/v3/search`, {
                params: {
                    part: 'snippet',
                    q: searchQuery,
                    type: 'video',
                    maxResults: 5,
                    key: YOUTUBE_API_KEY // Needs to be provided
                }
            });
            setSearchResults(response.data.items);
        } catch (err) {
            console.error("YouTube search failed (likely no API key)", err);
            // Fallback demo data if API fails or no key
            setSearchResults([
                {
                    id: { videoId: 'demo1' },
                    snippet: {
                        title: 'Demo: ' + searchQuery,
                        description: 'This is a simulated result because valid API Key is missing.',
                        thumbnails: { high: { url: 'https://via.placeholder.com/320x180' } }
                    }
                }
            ]);
        } finally {
            setSearching(false);
        }
    };

    const selectVideo = (video) => {
        setFormData({
            ...formData,
            name: video.snippet.title,
            description: video.snippet.description,
            videoUrl: `https://www.youtube.com/watch?v=${video.id.videoId}`,
            image: video.snippet.thumbnails.high?.url || video.snippet.thumbnails.default?.url
        });
        setSearchResults([]);
        setSearchQuery('');
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <main className="max-w-4xl mx-auto px-4 py-12">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                    <div className="bg-indigo-600 px-8 py-6">
                        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                            <Plus className="w-6 h-6" /> Add New Course
                        </h1>
                        <p className="text-indigo-100 mt-2">Create a new course manually or import from YouTube</p>
                    </div>

                    <div className="p-8">
                        {/* YouTube Import Section */}
                        <div className="mb-10 bg-red-50 p-6 rounded-xl border border-red-100">
                            <h3 className="text-red-700 font-bold flex items-center gap-2 mb-4">
                                <Youtube className="w-5 h-5" /> Import from YouTube
                            </h3>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search YouTube videos..."
                                    className="flex-1 px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-500"
                                />
                                <button
                                    onClick={searchYouTube}
                                    disabled={searching}
                                    className="bg-red-600 text-white px-6 rounded-lg font-medium hover:bg-red-700 disabled:opacity-50 transition-colors"
                                >
                                    {searching ? <Loader2 className="animate-spin" /> : 'Search'}
                                </button>
                            </div>

                            {searchResults.length > 0 && (
                                <div className="mt-4 space-y-3 bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                                    {searchResults.map(video => (
                                        <div key={video.id.videoId} className="flex gap-4 p-2 hover:bg-gray-50 cursor-pointer rounded-lg transition-colors" onClick={() => selectVideo(video)}>
                                            <img src={video.snippet.thumbnails.default.url} alt="" className="w-32 h-20 object-cover rounded" />
                                            <div>
                                                <h4 className="font-semibold text-gray-800 line-clamp-1">{video.snippet.title}</h4>
                                                <p className="text-xs text-gray-500 line-clamp-2">{video.snippet.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="relative">
                            <div className="absolute inset-0 flex items-center" aria-hidden="true">
                                <div className="w-full border-t border-gray-200"></div>
                            </div>
                            <div className="relative flex justify-center mb-8">
                                <span className="px-3 bg-white text-lg font-medium text-gray-500">Or Manual Entry</span>
                            </div>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Course Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                                    />
                                </div>

                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleInputChange}
                                        rows="4"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                                    ></textarea>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Video URL</label>
                                    <input
                                        type="text"
                                        name="videoUrl"
                                        value={formData.videoUrl}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Thumbnail Image URL</label>
                                    <input
                                        type="text"
                                        name="image"
                                        value={formData.image}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Price</label>
                                    <input
                                        type="number"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                                    >
                                        <option>Programming</option>
                                        <option>Design</option>
                                        <option>Business</option>
                                        <option>Marketing</option>
                                        <option>Science</option>
                                        <option>Language</option>
                                    </select>
                                </div>
                            </div>

                            <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                                <span className={`text-sm font-medium ${message.includes('Error') ? 'text-red-600' : 'text-green-600'}`}>
                                    {message}
                                </span>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-indigo-500/30 flex items-center gap-2"
                                >
                                    {loading ? <Loader2 className="animate-spin" /> : <Save size={18} />}
                                    Save Course
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Admin;
