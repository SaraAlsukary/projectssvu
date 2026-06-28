import React from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
    searchTerm: string;
    setSearchTerm: (val: string) => void;
    selectedDept: string;
    setSelectedDept: (val: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ searchTerm, setSearchTerm, selectedDept, setSelectedDept }) => {
    return (
        <section className="text-center py-12 px-4">
            <h1 className="text-[#0047AB] text-4xl font-black mb-4">هيئة التدريس المعتمدة</h1>
            <p className="text-gray-500 mb-8 max-w-2xl mx-auto">اختر المدرس لاستعراض وتحميل المقررات، الملخصات، والفيديوهات المتاحة.</p>

            <div className="bg-white p-2 rounded-full shadow-xl max-w-3xl mx-auto flex flex-col md:flex-row gap-2 items-center border border-gray-100">
                <div className="flex items-center flex-grow w-full px-4 gap-2">
                    <Search className="text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="ابحث عن مدرس..."
                        className="w-full p-2 outline-none text-sm"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <select
                    className="bg-gray-50 p-3 rounded-full outline-none text-sm w-full md:w-auto px-6 border-r border-gray-100 cursor-pointer"
                    value={selectedDept}
                    onChange={(e) => setSelectedDept(e.target.value)}
                >
                    <option value="all">كل الأقسام</option>
                    <optgroup label="كلية المعلوماتية والاتصالات">
                        <option value="ITE">الهندسة المعلوماتية (ITE)</option>
                        <option value="BAIT">تقانة المعلومات (BAIT)</option>
                        <option value="BACT">تقانة الاتصالات (BACT)</option>
                        <option value="BIT">ماجستير تقانة المعلومات (BIT)</option>
                    </optgroup>
                    <optgroup label="كلية العلوم الإدارية">
                        <option value="BSCM">العلوم الإدارية (BSCM)</option>
                        <option value="BHRM">إدارة الموارد البشرية (BHRM)</option>
                        <option value="BTHM">السياحة وإدارة الفنادق (BTHM)</option>
                    </optgroup>
                    <optgroup label="كلية العلوم الإنسانية">
                        <option value="BL">الحقوق (BL)</option>
                        <option value="BMC">الإعلام والاتصال (BMC)</option>
                        <option value="EDUC">دبلوم التأهيل التربوي (EDUC)</option>
                    </optgroup>
                    <optgroup label="المعاهد التقانية">
                        <option value="TIC">المعهد التقاني للحاسوب (TIC)</option>
                        <option value="TIBA">المعهد التقاني لإدارة الأعمال (TIBA)</option>
                        <option value="TITH">المعهد التقاني للعلوم السياحية والفندقية (TITH)</option>
                    </optgroup>
                </select>
            </div>
        </section>
    );
};

export default SearchBar;