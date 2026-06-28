import React, { useState, useMemo } from 'react';
import { Loader2 } from 'lucide-react';
import { useInstructors } from '../hook/useInstructors';
import SearchBar from '../components/instructors/SearchBar'; // تأكد من مسار الاستيراد
import InstructorCard from '../components/instructors/InstructorCard'; // تأكد من مسار الاستيراد
import Navbar from '../components/templates/Navbar';
import Footer from '../components/templates/Footer';


const Instructors: React.FC = () => {
    const { instructors, isLoading } = useInstructors();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedDept, setSelectedDept] = useState('all');

    const filteredInstructors = useMemo(() => {
        return instructors?.filter((ins: any) => {
            const matchesSearch = ins?.name?.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesDept = selectedDept === 'all' || ins?.specialization === selectedDept;
            return matchesSearch && matchesDept;
        });
    }, [instructors, searchTerm, selectedDept]);

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#F4F7F6]">
                <Loader2 className="animate-spin text-[#0047AB]" size={40} />
            </div>
        );
    }

    return (
        <>
            <Navbar />
            <div className="min-h-screen bg-[#F4F7F6] font-cairo" dir="rtl">

                <SearchBar
                    searchTerm={searchTerm}
                    setSearchTerm={setSearchTerm}
                    selectedDept={selectedDept}
                    setSelectedDept={setSelectedDept}
                />

                <section className="px-[8%] pb-20">
                    {filteredInstructors?.length! > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                            {filteredInstructors?.map((instructor: any) => (
                                <InstructorCard key={instructor?.id} instructor={instructor} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 text-gray-400 font-bold text-lg">
                            لا يوجد مدرسين يطابقون بحثك
                        </div>
                    )}
                </section>

            </div>
            <Footer />
        </>
    );
};

export default Instructors;