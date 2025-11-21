import React from "react";
import Link from "next/link";

interface ProductBlockProps {
    title: string;
    description?: string;
    href: string;
}

const ProductBlock: React.FC<ProductBlockProps> = ({ title, description, href }) => {
    return (
        <Link href={href} className="w-full">
            <div className="flex flex-col items-center justify-center h-64 sm:h-72 bg-gray-100 rounded-lg shadow-md cursor-pointer hover:bg-gray-200 transition p-4 text-center">
                <h2 className="text-xl font-bold mb-2 dark:text-black">{title}</h2>
                {description && <p className="dark:text-black">{description}</p>}
            </div>
        </Link>
    );
};

export default ProductBlock;