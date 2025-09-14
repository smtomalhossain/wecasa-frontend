"use client";
import React from "react";
import PageLayout from "../layout/PageLayout";
import Link from "next/link";
import Masonry from "react-masonry-css";
// import { PartnerLinkData, ServiceLinkData } from "@/assets/data/home-cleaning/aboutData";
import { KeepingAboutLinkData } from "@/assets/data/house-keeping/keepingAboutData";

const AboutKeeping = () => {
  // responsive Masonry settings
  const breakpointColumnsObj = {
    default: 3, // desktop = 3 cols
    1024: 2,    // tablet = 2 cols
    640: 1,     // mobile = 1 col
  };

  return (
    <PageLayout variant="default">
      <div className="text-left">
        <h1 className="text-2xl font-black text-gray-900 mb-5">
          Vous saurez tout sur le ménage état des lieux
        </h1>
      </div>

      {/* Masonry Grid */}
      <Masonry
        breakpointCols={breakpointColumnsObj}
        className="flex gap-4"
        columnClassName="space-y-4"
      >
        {/* First Colum */}
        {/* Box 1 */}
        <div className="border border-gray-200 p-5 rounded-xl">
          <h2 className="text-[15px] font-bold text-gray-900 mb-3">
            Pourquoi est-il important de réaliser un nettoyage complet avant un état des lieux de sortie ?
          </h2>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Un nettoyage complet est crucial pour éviter les retenues sur votre dépôt de garantie et pour garantir la satisfaction de votre propriétaire ou de l&apos;agence immobilière.
          </p>

        </div>
        {/* Box 2 */}
        <div className="border border-gray-200 p-5 rounded-xl">
          <h2 className="text-[15px] font-bold text-gray-900 mb-3">
            Quel prix pour le nettoyage d&apos;une maison ?
          </h2>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            La superficie d&apos;une maison et son agencement sur plusieurs niveaux influencent le montant de votre nettoyage. Pour une maison de 100m², un rendez-vous de 6 à 8 heures s&apos;avère généralement nécessaire. Nos professionnels établissent un diagnostic précis pour nettoyer de fond en comble votre habitation.
          </p>

          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Le prix varie aussi selon l&apos;objectif : un nettoyage avant état des lieux requiert plus d&apos;attention qu&apos;un entretien classique. Si des réparations locatives sont nécessaires, mieux vaut les réaliser avant de faire appel à nos experts du nettoyage.
          </p>
        </div>
        {/* Box 3 */}
        <div className="border border-gray-200 p-5 rounded-xl">
          <h2 className="text-[15px] font-bold text-gray-900 mb-3">
            Pourquoi faire appel à un professionnel pour un ménage état des lieux de sortie ?
          </h2>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Le ménage d’état des lieux de sortie peut être stressant, surtout en plein déménagement. En faisant appel à un pro Wecasa, vous vous assurez de retrouver votre logement comme neuf une fois la session terminée. C&apos;est la promesse d&apos;un véritable gain de temps et d&apos;un résultat impeccable grâce aux gestes experts des professionnels Wecasa.
          </p>
        </div>


        {/* Secend Colum */}
        {/* Box 4*/}
        <div className="border border-gray-200 p-4 rounded-xl">
          <h2 className="text-[15px] font-bold text-gray-900 mb-3">
            Ménage états des lieux de sortie, quel tarif ?
          </h2>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Pour un nettoyage état des lieux, comptez <strong className="text-black">32,90 €/h</strong>, soit <strong className="text-black">16,45 €/h</strong> après -50% de crédit d&apos;impôt. Désormais vous pouvez <Link className="text-black font-medium underline" href="/">bénéficier de l&apos;avance immédiate du crédit d&apos;impôt</Link> et ne payer directement que la moitié du tarif ménage état des lieux. !
          </p>
        </div>
        {/* Box 5*/}
        <div className="border border-gray-200 p-4 rounded-xl">
          <h2 className="text-[15px] font-bold text-gray-900 mb-3">
            Que comprend un ménage état des lieux de sortie ?
          </h2>

          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Le <strong className="text-black">ménage d&apos;état des lieux de sortie</strong> peut inclure diverses tâches. À vous de voir avec votre aide ménagère quelles sont vos priorités selon le temps prévu pour votre session ménage.
          </p>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Parmi les tâches que peut réaliser un pro Wecasa, vous trouverez :
          </p>

          <div className="text-gray-800 leading-relaxed text-[15px] mb-3 pl-5">
            <ul className="list-disc pl-5">
              <li>
                <span>Le nettoyage des sols</span>
              </li>
              <li>
                <span>
                  Le ménage de la cuisine
                </span>
              </li>
              <li>
                <span>Le ménage de la salle de bain</span>
              </li>
              <li>
                <span>
                  Le nettoyage des vitres
                </span>
              </li>
            </ul>
          </div>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Attention, les pros Wecasa ne font pas de réparations mais s&apos;occupent uniquement du nettoyage. Ils ne reboucheront pas de trous dans les murs ou ne répareront pas d&apos;éléments endommagés.
          </p>
        </div>
        {/* Box 6*/}
        <div className="border border-gray-200 p-4 rounded-xl">
          <h2 className="text-[15px] font-bold text-gray-900 mb-3">
            Comment réserver un service de ménage d&apos;état des lieux de sortie urgent près de chez moi ?
          </h2>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Vous avez une urgence pour un <strong className="text-black">ménage état des lieux</strong> de sortie et vous cherchez une entreprise de ménage sérieuse pour un service rapide ? Optez pour Wecasa ! Réserver un service de ménage à domicile pour particulier n&apos;a jamais été aussi simple. En quelques clics, nos professionnels interviennent rapidement pour faire briller votre intérieur, même en dernière minute.
          </p>
        </div>


        {/* 3rd Colum */}
        {/* Box 7*/}
        <div className="border border-gray-200 p-4 rounded-xl">
          <h2 className="text-[15px] font-bold text-gray-900 mb-3">
            Quel prix pour le nettoyage d&apos;un appartement ?
          </h2>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Les tarifs varient principalement selon la surface et l&apos;état de propreté de votre logement. Pour un studio ou un 2 pièces, comptez environ 3 à 4 heures de prestation. Un appartement familial de 3 à 4 pièces nécessite généralement 5 à 6 heures pour un nettoyage complet.
          </p>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            La première impression est essentielle lors de la réalisation de l&apos;état des lieux. Les professionnels s&apos;attaquent à chaque espace : salle de bain, cuisine avec ses plaques de cuisson et son lave-vaisselle, sans oublier les joints de carrelage et grilles d&apos;aération.
          </p>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Avec le <Link className="text-black underline font-medium cursor-pointer" href="/">crédit d&apos;impôt</Link> de 50%, le prix total devient très avantageux. Un entretien régulier permet d&apos;éviter les mauvaises surprises et de distinguer l&apos;usure normale de la négligence dans votre contrat de bail.
          </p>
        </div>
        {/* Box 8*/}
        <div className="border border-gray-200 p-4 rounded-xl">
          <h2 className="text-[15px] font-bold text-gray-900 mb-3">
            Combien de temps prévoir pour un ménage état des lieux ?
          </h2>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Il faudra compter plus de temps que pour un ménage classique si vous souhaitez que le professionnel ait le temps de faire tout le nécessaire.
          </p>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            On s&apos;efforce de proposer un prix juste. Et grâce au crédit d&apos;impôt et à son service d&apos;avance immédiate, nous parvenons à proposer des tarifs abordables. Tout ça en rémunérant nos pros du dépoussiérage comme ils le méritent !
          </p>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Cela dépendra aussi beaucoup de la <strong className="text-black">taille du logement</strong> et de son état actuel. Ne sous-estimez pas le temps nécessaire pour faire briller votre appartement ou votre maison au risque que le professionnel ne puisse pas faire tout ce qu’il souhaite.
          </p>

        </div>
        {/* Box 9 */}
        <div className="border border-gray-200 p-5 rounded-xl">
          <h2 className="text-[15px] font-bold text-gray-900 mb-3">
            Vous souhaitez plus d&apos;informations concernant le ménage état des lieux ou déménagement avec Wecasa ?
          </h2>

          <div className="text-gray-800 leading-relaxed text-[15px] mb-3 pl-5">
            {KeepingAboutLinkData.map((item, index) => (
              <ul key={index} className="list-disc leading-6 pl-5">
                <li className="underline text-black text-[15px] font-medium">
                  <Link href={item.link}>{item.title}</Link>
                </li>

              </ul>
            ))}
          </div>
        </div>

        {/* 4th Colum */}
        {/* Box 10 */}
        <div className="border border-gray-200 p-5 rounded-xl">
          <h2 className="text-[15px] font-bold text-gray-900 mb-3">
            Pourquoi choisir Wecasa comme société de nettoyage pour votre maison ?
          </h2>

          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Faire confiance aux experts Wecasa pour votre <strong className="text-black">ménage à domicile</strong>, c&apos;est l&apos;assurance d&apos;un service sur-mesure adapté à vos besoins. Notre équipe d&apos;aides ménagères qualifiées maîtrise les techniques spécifiques pour faire briller chaque pièce de votre maison.
          </p>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            La qualité de nos prestations se reflète dans la satisfaction de nos clients, avec une note moyenne de <strong className="text-black">4,9/5</strong> basée sur plus de 300 000 avis. Chaque intervention est assurée par des professionnels minutieusement sélectionnés, formés aux dernières techniques et équipés pour traiter tous types de surfaces.
          </p>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Lors d&apos;un appel à un professionnel Wecasa, vous bénéficiez d&apos;une intervention adaptée à votre emploi du temps, même en dernière minute. Notre objectif : vous offrir un bon le frais dans votre intérieur et vous libérer totalement de la charge mentale du ménage. En cas de besoin, nos prestations sont reconnues par les huissiers de justice pour les états des lieux.
          </p>
        </div>
        {/* Box 11 */}
        <div className="border border-gray-200 p-5 rounded-xl">
          <h2 className="text-[15px] font-bold text-gray-900 mb-3">
            Comment trouver une société de ménage autour de moi pour un ménage état des lieux de sortie ?
          </h2>

          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Pour un <strong className="text-black">ménage d’état des lieux de sortie,</strong> trouvez facilement une société de ménage autour de vous avec Wecasa. Nos pros s&apos;occupent de tout pour un départ serein !
          </p>
        </div>
        {/* Box 12 */}
        <div className="border border-gray-200 p-5 rounded-xl">
          <h2 className="text-[15px] font-bold text-gray-900 mb-3">
          Qui peut réserver un ménage état des lieux Wecasa ?
          </h2>

          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
          La prestation de <strong className="text-black">ménage état des lieux</strong> chez Wecasa s&apos;adresse spécifiquement aux <strong className="text-black">locataires</strong> qui souhaitent rendre leur logement impeccable avant la remise des clés. Si vous êtes en fin de bail et que vous devez préparer votre appartement ou maison pour l&apos;état des lieux, ce service est fait pour vous. Nos pros s&apos;occupent de tout, en veillant à <strong className="text-black">respecter les critères de propreté attendus, </strong>vous permettant ainsi de partir l&apos;esprit léger ! L&apos;offre ne concerne pas les propriétaires bailleurs.
          </p>
         
        </div>
      </Masonry>

      {/* Call to Action Button */}
      <div className="flex justify-center mt-8">
        <button className="inline-flex flex-row justify-center items-center text-center no-underline px-[1.067rem] py-[0.567rem] md:px-[1.333rem] md:py-[0.733rem] rounded-[33.333rem] font-medium cursor-pointer transition-all duration-300 ease-out text-white border-none bg-gradient-to-r from-orange-400 via-red-500 to-pink-500">
          Réserver mon ménage
        </button>
      </div>
    </PageLayout>
  );
};

export default AboutKeeping;
