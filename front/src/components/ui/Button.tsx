// src/components/ui/Button.tsx
interface ButtonProps {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'accent' | 'vibrant'|'outline';
    onClick?: () => void;
    className?: string;
    type?:string;
    disabled?: boolean;
}

export const Button = ({ children, variant = 'primary', onClick, className }: ButtonProps) => {
    const baseStyles = "px-6 py-2.5 rounded-full font-bold transition-all transform hover:-translate-y-0.5 shadow-md cursor-pointer";
    const variants = {
        primary: "bg-[#0047AB] text-white hover:shadow-[#0047AB]/30",
        secondary: "text-[#0047AB] bg-transparent",
        accent: "bg-[#007BFF] text-white",
        vibrant: "bg-[#00C853] text-white hover:shadow-[#00C853]/30",
        outline:""
    };

    return (
        <button onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`}>
            {children}
        </button>
    );
};