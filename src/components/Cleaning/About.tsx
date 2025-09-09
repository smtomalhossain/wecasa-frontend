import React from 'react';
import PageLayout from '../layout/PageLayout';

const About = () => {
    return (
        <PageLayout variant='default'>
            <div className="text-left ">
                <h1 className="text-2xl font-black text-gray-900 mb-5">
                    Tout savoir sur les services ménage Wecasa
                </h1>
            </div>

            {/* Row 1 - Left side boxes */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {/* Box 1 */}
                <div className="border border-gray-200 p-4 rounded-xl ">
                    <h2 className="text-xl font-bold text-gray-900 mb-3">
                        Pourquoi les meilleurs hommes et femmes de ménage de France sont chez Wecasa?
                    </h2>
                    <p className="text-gray-700 leading-relaxed text-sm">
                        Nos partenaires femmes et hommes de ménage sont disponibles partout en France :
                        Paris, Marseille, Lyon, Toulouse, Nice, Nantes, Strasbourg, Montpellier,
                        Bordeaux, Lille, Rennes, Grenoble...
                    </p>
                    <p className="text-gray-700 leading-relaxed text-sm mt-2">
                        L&apos;aide à domicile représente un avantage considérable dans nos vies bien remplies.
                        Nos femmes et hommes de ménage sont de vrais super-héros qui vous font gagner
                        du temps précieux.
                    </p>
                </div>

                {/* Box 2 */}
                <div className="border border-gray-200 p-4 rounded-xl ">
                    <h2 className="text-xl font-bold text-gray-900 mb-3">
                        Vous souhaitez tout savoir sur le crédit d&apos;impôt ménage de 50% avec Wecasa?
                    </h2>
                    <p className="text-gray-700 leading-relaxed text-sm">
                        Wecasa est déclaré &quot;Service à la Personne&quot; et vous permet de bénéficier d&apos;un
                        crédit d&apos;impôt de 50% sur vos factures de ménage et repassage.
                    </p>
                    <div className="bg-blue-50 p-3 rounded-lg mt-3">
                        <h3 className="text-sm font-semibold text-blue-900 mb-1">
                            NOUVEAU ! L&apos;avance immédiate du crédit d&apos;impôt est disponible.
                        </h3>
                        <p className="text-blue-800 text-xs">
                            Vous pouvez souscrire à cette option pour ne payer que 50% du coût de la prestation
                            au moment de la réservation.
                        </p>
                    </div>
                </div>

                {/* Box 3 */}
                <div className="border border-gray-200 p-4 rounded-xl ">
                    <h2 className="text-xl font-bold text-gray-900 mb-3">
                        Vous êtes à la recherche de services de ménage ponctuel ou régulier?
                    </h2>
                    <p className="text-gray-700 leading-relaxed text-sm">
                        Nos services de ménage à domicile s&apos;adaptent à vos besoins : ponctuels ou réguliers,
                        sans fréquence ni durée imposées.
                    </p>
                    <h3 className="text-sm font-semibold text-gray-900 mb-2 mt-3">
                        Des idées de nettoyage appartement ou maison :
                    </h3>
                    <ul className="space-y-1 text-gray-700 text-xs">
                        <li className="flex items-start">
                            <span className="text-blue-600 mr-2">•</span>
                            Nettoyage des sols (aspirateur et serpillière)
                        </li>
                        <li className="flex items-start">
                            <span className="text-blue-600 mr-2">•</span>
                            Nettoyage des murs
                        </li>
                        <li className="flex items-start">
                            <span className="text-blue-600 mr-2">•</span>
                            Nettoyage de la salle de bain
                        </li>
                        <li className="flex items-start">
                            <span className="text-blue-600 mr-2">•</span>
                            Nettoyage de la cuisine
                        </li>
                    </ul>
                </div>
            </div>

            {/* Row 2 - Right side boxes */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {/* Box 4 */}
                <div className="border border-gray-200 p-4 rounded-xl ">
                    <h2 className="text-xl font-bold text-gray-900 mb-3">
                        Pourquoi faire confiance à Wecasa dans le cadre d&apos;un service de ménage à domicile ?
                    </h2>
                    <p className="text-gray-700 leading-relaxed text-sm">
                        Confier les clés de son domicile à un inconnu peut être source d&apos;inquiétude.
                        Chez Wecasa, nous avons mis en place un processus de sélection pointu et rigoureux.
                    </p>
                    <h3 className="text-sm font-semibold text-gray-900 mb-2 mt-3">
                        Comment sont sélectionnés les hommes et femmes de ménage Wecasa ?
                    </h3>
                    <ul className="space-y-1 text-gray-700 text-xs">
                        <li className="flex items-start">
                            <span className="text-blue-600 mr-2">•</span>
                            Statut de professionnel indépendant
                        </li>
                        <li className="flex items-start">
                            <span className="text-blue-600 mr-2">•</span>
                            Agrément services à la personne
                        </li>
                        <li className="flex items-start">
                            <span className="text-blue-600 mr-2">•</span>
                            Vérification du casier judiciaire
                        </li>
                    </ul>
                </div>

                {/* Box 5 */}
                <div className="border border-gray-200 p-4 rounded-xl ">
                    <h2 className="text-xl font-bold text-gray-900 mb-3">
                        En bref, le service Wecasa Ménage c&apos;est :
                    </h2>
                    <ul className="space-y-1 text-gray-700 text-xs">
                        <li className="flex items-start">
                            <span className="text-green-600 mr-2">✓</span>
                            Des femmes et hommes de ménage fiables et efficaces
                        </li>
                        <li className="flex items-start">
                            <span className="text-green-600 mr-2">✓</span>
                            Des professionnels rigoureusement sélectionnés
                        </li>
                        <li className="flex items-start">
                            <span className="text-green-600 mr-2">✓</span>
                            L&apos;assurance des meilleurs grâce aux notes et avis clients
                        </li>
                        <li className="flex items-start">
                            <span className="text-green-600 mr-2">✓</span>
                            Une réservation simple et rapide en quelques clics
                        </li>
                        <li className="flex items-start">
                            <span className="text-green-600 mr-2">✓</span>
                            La possibilité de tout gérer en ligne
                        </li>
                        <li className="flex items-start">
                            <span className="text-green-600 mr-2">✓</span>
                            Aucune démarche administrative
                        </li>
                        <li className="flex items-start">
                            <span className="text-green-600 mr-2">✓</span>
                            50% de crédit d&apos;impôt sur la facture
                        </li>
                        <li className="flex items-start">
                            <span className="text-green-600 mr-2">✓</span>
                            Aucune période d&apos;engagement
                        </li>
                    </ul>
                </div>

                {/* Box 6 */}
                <div className="border border-gray-200 p-4 rounded-xl ">
                    <h2 className="text-xl font-bold text-gray-900 mb-3">
                        Combien coûte une session de nettoyage Wecasa?
                    </h2>
                    <p className="text-gray-700 leading-relaxed text-sm">
                        Le prix varie selon le temps nécessaire, la taille de votre maison, le nombre
                        de pièces et l&apos;état de votre logement.
                    </p>
                    <div className="bg-orange-50 p-3 rounded-lg border-l-4 border-orange-400 mt-3">
                        <p className="text-orange-900 font-semibold text-sm">
                            Notre tarif horaire commence à 26,90 €/h, tarif qui est à diviser de moitié
                            grâce au crédit d&apos;impôt !
                        </p>
                    </div>
                </div>
            </div>

            {/* Row 3 - Bottom boxes */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {/* Box 7 */}
                <div className="border border-gray-200 p-4 rounded-xl ">
                    <h2 className="text-xl font-bold text-gray-900 mb-3">
                        Une session Wecasa Ménage à Domicile : comment ça fonctionne ?
                    </h2>
                    <p className="text-gray-700 leading-relaxed text-sm">
                        Notre site internet et notre application mobile sont simples, clairs et intuitifs
                        pour réserver votre prestation de ménage à domicile.
                    </p>
                    <h3 className="text-sm font-semibold text-gray-900 mb-2 mt-3">
                        Comment réserver votre prestation de ménage-repassage partout en France ?
                    </h3>
                    <ol className="space-y-2 text-gray-700 text-xs">
                        <li className="flex items-start">
                            <span className="bg-gray-200 text-black rounded-full w-5 h-5 flex items-center justify-center text-xs font-semibold mr-2 mt-0.5">1</span>
                            Indiquez le service dont vous avez besoin
                        </li>
                        <li className="flex items-start">
                            <span className="bg-gray-200 text-black rounded-full w-5 h-5 flex items-center justify-center text-xs font-semibold mr-2 mt-0.5">2</span>
                            Précisez le nombre d&apos;heures et la nature du service
                        </li>
                        <li className="flex items-start">
                            <span className="bg-gray-200 text-black rounded-full w-5 h-5 flex items-center justify-center text-xs font-semibold mr-2 mt-0.5">3</span>
                            Saisissez l&apos;adresse et l&apos;horaire souhaité
                        </li>
                        <li className="flex items-start">
                            <span className="bg-gray-200 text-black rounded-full w-5 h-5 flex items-center justify-center text-xs font-semibold mr-2 mt-0.5">4</span>
                            Confirmez la réservation
                        </li>
                        <li className="flex items-start">
                            <span className="bg-gray-200 text-black rounded-full w-5 h-5 flex items-center justify-center text-xs font-semibold mr-2 mt-0.5">5</span>
                            Le jour J, votre professionnel arrive
                        </li>
                        <li className="flex items-start">
                            <span className="bg-gray-200 text-black rounded-full w-5 h-5 flex items-center justify-center text-xs font-semibold mr-2 mt-0.5">6</span>
                            Pour les prestations régulières, confiez vos clés
                        </li>
                    </ol>
                </div>

                {/* Box 8 */}
                <div className="border border-gray-200 p-4 rounded-xl ">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                        Besoin d&apos;idées pour votre prochaine prestation de ménage-repassage à domicile ?
                    </h3>
                    <ul className="space-y-1 text-gray-700 text-xs">
                        <li className="flex items-start">
                            <span className="text-blue-600 mr-2">•</span>
                            Comment sont sélectionnés les femmes et hommes de ménage ?
                        </li>
                        <li className="flex items-start">
                            <span className="text-blue-600 mr-2">•</span>
                            Comment remplacer une femme de ménage en cas d&apos;imprévu ?
                        </li>
                        <li className="flex items-start">
                            <span className="text-blue-600 mr-2">•</span>
                            Quels sont les avantages de l&apos;aide ménage &quot;au noir&quot; ?
                        </li>
                        <li className="flex items-start">
                            <span className="text-blue-600 mr-2">•</span>
                            Comment organiser un grand nettoyage de printemps ?
                        </li>
                        <li className="flex items-start">
                            <span className="text-blue-600 mr-2">•</span>
                            Comment préparer un ménage de fin de bail ?
                        </li>
                        <li className="flex items-start">
                            <span className="text-blue-600 mr-2">•</span>
                            Comment choisir les produits de nettoyage ?
                        </li>
                        <li className="flex items-start">
                            <span className="text-blue-600 mr-2">•</span>
                            Quel est le prix du ménage à domicile ?
                        </li>
                    </ul>
                </div>

                {/* Box 9 */}
                <div className="border border-gray-200 p-4 rounded-xl ">
                    <h2 className="text-xl font-bold text-gray-900 mb-3">
                        Comment réserver un service de ménage à domicile urgent près de chez moi ?
                    </h2>
                    <p className="text-gray-700 leading-relaxed text-sm">
                        Wecasa propose une intervention rapide pour vos besoins urgents de ménage.
                        Nos professionnels sont disponibles rapidement, même à la dernière minute,
                        pour répondre à vos demandes d&apos;urgence.
                    </p>
                    <div className="bg-blue-50 p-3 rounded-lg mt-3">
                        <p className="text-blue-800 font-semibold text-sm">
                            Découvrez comment préparer votre première prestation de ménage à domicile.
                        </p>
                    </div>
                </div>
            </div>

            {/* Call to Action Button */}
            <div className="flex justify-center mt-8">
                <button className="inline-flex  flex-row justify-center items-center text-center no-underline px-[1.067rem] py-[0.567rem] md:px-[1.333rem] md:py-[0.733rem] rounded-[33.333rem] font-medium cursor-pointer transition-all duration-300 ease-out text-white border-none bg-gradient-to-r from-orange-400 via-red-500 to-pink-500">
                    Réserver mon ménage
                </button>
            </div>

        </PageLayout>
    );
}

export default About;
