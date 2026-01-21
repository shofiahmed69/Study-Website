import { PlayCircle, Clock, Tag, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

const CourseCard = ({ course }) => {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 flex flex-col h-full"
        >
            <div className="relative aspect-video overflow-hidden">
                <img
                    src={course.image || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=60"}
                    alt={course.name}
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                />
                <a
                    href={course.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity backdrop-blur-sm"
                >
                    <PlayCircle className="w-16 h-16 text-white drop-shadow-lg" />
                </a>
            </div>

            <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-semibold rounded-full flex items-center gap-1">
                        <Tag size={12} />
                        {course.category || "General"}
                    </span>
                    {course.price > 0 ? (
                        <div className="flex items-center text-gray-900 font-bold ml-auto gap-0.5">
                            <DollarSign size={14} className="text-gray-500" strokeWidth={3} />
                            <span>{course.price}</span>
                        </div>
                    ) : (
                        <span className="text-green-600 font-bold ml-auto">Free</span>
                    )}
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 leading-tight">
                    {course.name}
                </h3>

                <p className="text-gray-600 text-sm line-clamp-3 mb-4 flex-1">
                    {course.description || "No description available."}
                </p>


            </div>
        </motion.div>
    );
};

export default CourseCard;
