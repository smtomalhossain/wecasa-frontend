
import PageLayout from '@/components/layout/PageLayout';
import Link from 'next/link';

const TopArticles = () => {
    const articles = [
        "Comprendre les tarifs de nettoyage au m²",
        "Tarif ménage location saisonnière: Guide complet pour les propriétaires",
        "Prix femme de ménage 2h par semaine : tarifs et avantages",
        "Ménage à domicile: combien d'heures de ménage pour 100m2 ?",
        "Ménage en résidence secondaire: tarif, crédit d'impôt, tâches ménagères...",
        "Ménage pour personne handicapée",
        "Les aides ménagères Wecasa: comment sont-elles sélectionnées ?",
        "Trouver du travail dans le nettoyage",
        "Tarif repassage à domicile : prix, statuts, solutions...",
        "Dame de compagnie : une profession d'aide à domicile"
    ];

    const getNumberColor = (index: number) => {
        const colors = [
            'text-gray-600', // 1
            'text-black',    // 2
            'text-yellow-500', // 3
            'text-blue-500',   // 4
            'text-pink-500',   // 5
            'text-gray-600',   // 6
            'text-black',      // 7
            'text-yellow-500', // 8
            'text-blue-500',   // 9
            'text-pink-500'    // 10
        ];
        return colors[index];
    };

    return (
        <PageLayout>
            <div className="bg-white">
                <h2 className="text-3xl font-black text-gray-800 mb-4">Top articles ménage</h2>

                <div className="grid grid-cols-1 px-4 md:grid-cols-2 lg:gap-8">
                    {/* Left Column */}
                    <div className="">
                        {articles.slice(0, 5).map((article, index) => (
                            <div key={index} className="border-b border-gray-200 py-2">
                                <div className="flex items-center gap-4">
                                    <span className={`text-4xl font-black ${getNumberColor(index)}`}>
                                        {index + 1}
                                    </span>
                                    <Link href="/" className="text-gray-800 text-[15px] font-bold leading-relaxed">
                                        {article}
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Right Column */}
                    <div className="">
                        {articles.slice(5, 10).map((article, index) => (
                            <div key={index + 5} className="border-b border-gray-200 py-2 ">
                                <div className="flex items-center gap-4">
                                    <span className={`text-4xl font-black ${getNumberColor(index + 5)}`}>
                                        {index + 6}
                                    </span>
                                    <Link href="/" className="text-gray-800 text-sm  font-bold leading-relaxed">
                                        {article}
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </PageLayout>
    );
}

export default TopArticles;
