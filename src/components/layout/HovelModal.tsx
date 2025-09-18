import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface ServiceItem {
    text: string;
    highlight?: boolean;
    link?: string;
}

interface ServiceColumn {
    col: number;
    items: (string | ServiceItem)[];
}

export interface HoverModalProps {
    title: string;
    buttonText: string;
    mainLink: { title: string; link: string };
    servicesTitle: string;
    services: ServiceColumn[];
    onClose?: () => void;
}

const HoverModal: React.FC<HoverModalProps> = ({
    title,
    buttonText,
    mainLink,
    servicesTitle,
    services,
    onClose,
}) => {
    const router = useRouter();

    const handleBookingClick = () => {
        router.push('/domestic-cleaning/booking');
        if (onClose) onClose();
    };
    return (
        <div className="bg-white p-5 rounded-3xl w-[550px] mx-auto my-1 shadow-lg">
            {/* Header */}
            <div className="flex flex-col items-center text-center">
                <h2 className="text-lg font-extrabold text-orange-500 mb-4">{title}</h2>
                <button
                    onClick={handleBookingClick}
                    className="px-6 py-2 font-semibold text-white rounded-full 
                     bg-gradient-to-r from-orange-500 to-pink-500 
                     transition-all duration-300 ease-in-out transform hover:shadow-lg cursor-pointer"
                >
                    {buttonText}
                </button>
                <Link
                    href={mainLink.link}
                    onClick={onClose}
                    className="mt-4 text-sm underline flex items-center font-medium text-gray-800 dark:text-gray-200 group"
                >
                    {mainLink.title}
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 ml-2 transition-transform duration-300 ease-in-out group-hover:translate-x-1"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                        />
                    </svg>
                </Link>
            </div>

            {/* Services */}
            <div className="mt-8 text-gray-800 dark:text-gray-200">
                <h3 className="text-xl font-bold mb-4">{servicesTitle}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {services.map((col, idx) => (
                        <ul key={idx} className="space-y-2 text-gray-600 dark:text-gray-400">
                            {col.items.map((item, i) =>
                                typeof item === "string" ? (
                                    <li key={i}>{item}</li>
                                ) : item.link ? (
                                    <li key={i} className={item.highlight ? "text-orange-500 font-medium" : ""}>
                                        <Link 
                                            href={item.link}
                                            onClick={onClose}
                                            className="hover:text-orange-500 transition-colors duration-200"
                                        >
                                            {item.text}
                                        </Link>
                                    </li>
                                ) : (
                                    <li key={i} className={item.highlight ? "text-orange-500 font-medium" : ""}>
                                        {item.text}
                                    </li>
                                )
                            )}
                        </ul>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HoverModal;
