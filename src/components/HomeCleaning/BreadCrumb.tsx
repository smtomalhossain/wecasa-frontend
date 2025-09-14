import React from 'react';
import Link from 'next/link';
import { IoChevronForward } from 'react-icons/io5';

const BreadCrumb = () => {
    return (
        <div className="bg-white border-y border-gray-200">
            <div className='max-w-6xl mx-auto px-4'>
            <div className="py-1.5">
                <nav aria-label="breadcrumb" className="text-sm text-gray-600">
                    <ol className="flex items-center gap-2">
                        <li>
                            <Link href="/" className="h">Accueil</Link>
                        </li>
                        <li className="text-gray-400" aria-hidden="true">
                            <IoChevronForward />
                        </li>
                        <li className="text-gray-700">Ménage à domicile</li>
                    </ol>
                </nav>
            </div>
            </div> 
        </div>
    );
}

export default BreadCrumb ;
