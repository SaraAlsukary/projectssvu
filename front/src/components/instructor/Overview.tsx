// src/components/instructor/Overview.tsx
import { motion } from 'framer-motion';
import { useCourseFile } from '../../hook/useCourseFile';
import { useVideos } from '../../hook/useVideo';

const Overview = ({ user }: { user: any }) => {
    const { stats: fileStats } = useCourseFile();
    const { stats: videoStats } = useVideos();

    const StatCard = ({ icon, label, value }: any) => (
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-50 flex flex-col items-center justify-center text-center">
            <span className="text-3xl mb-2">{icon}</span>
            <h4 className="text-gray-400 text-xs mb-1">{label}</h4>
            <p className="text-2xl font-black text-[#0047AB]">{value}</p>
        </div>
    );

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="text-2xl font-black text-[#0047AB] mb-8">مرحباً بك {user?.full_name}!</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                <StatCard icon="📄" label="إجمالي الملفات" value={fileStats?.total_files || 0} />
                <StatCard icon="⬇️" label="تحميلات الملفات" value={fileStats?.total_downloads || 0} />
                <StatCard icon="🎬" label="إجمالي الفيديوهات" value={videoStats?.total_videos || 0} />
                <StatCard icon="👁️" label="مشاهدات الفيديوهات" value={videoStats?.total_views || 0} />
            </div>
        </motion.div>
    );
};

export default Overview;