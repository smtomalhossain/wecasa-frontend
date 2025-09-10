"use client";
import React from "react";
import PageLayout from "../layout/PageLayout";
import Link from "next/link";
import Masonry from "react-masonry-css";
import { PartnerLinkData, ServiceLinkData } from "@/assets/data/home-cleaning/aboutData";

const About = () => {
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
          Tout savoir sur les services ménage Wecasa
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
            Pourquoi les meilleurs hommes et femmes de ménage de France sont chez
            Wecasa ?
          </h2>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Les <strong className="text-black">femmes de ménage</strong> et{" "}
            <strong className="text-black">hommes de ménage</strong> partenaires
            Wecasa sont disponibles dans toute la France et en particulier dans
            toutes les grandes villes suivantes :
          </p>
          {PartnerLinkData.map((item, index) => (
            <div className="px-6" key={index}>
              <li className="underline text-black text-[15px] font-medium">
                <Link href={item.link}>{item.title}</Link>
              </li>
            </div>
          ))}
          <li className=" text-black text-[15px] px-6 font-medium">
            <Link href="/">...</Link>
          </li>

          <p className="text-gray-800 leading-relaxed text-[15px] mb-4 mt-3">
            Les{" "}
            <a className="font-medium text-black underline cursor-pointer">
              aides ménagères
            </a>{" "}
            sont un atout considérable au quotidien. Elles nous permettent de
            gagner du temps, dans une vie à 100 à l'heure, à devoir gérer la vie
            professionnelle, notre moitié et nos enfants. Quitter le travail à 19
            heures, courir le mercredi après-midi pour emmener l'aîné au sport et
            le cadet à la musique, gérer les courses et les devoirs, etc.
            Difficile d'être un(e) super-héros !
          </p>

          <p className="text-gray-800 leading-relaxed text-[15px] mb-4">
            Les hommes ou femmes de ménage sont d'une aide incroyable car ils
            prennent avec brio le relais de toutes les tâches ménagères. Peur de
            confier votre intérieur ? Misez sur Wecasa ! Les{" "}
            <strong className="text-black">fées du logis Wecasa ménage </strong>{" "}
            assurent chaque jour des services de nettoyage avec succès. Quand on
            y a goûté, difficile de s'en passer !
          </p>

          <p className="text-gray-800 leading-relaxed text-[15px] mb-4">
            De nombreuses personnes hésitent encore à prendre un homme ou une{" "}
            <strong className="text-black">
              femme de ménage à domicile.
            </strong>{" "}
            Pourtant, leurs prestations s'adressent bel et bien à tout le monde.
            Que vous soyez jeune actif, une famille monoparentale ou nombreuse,
            dites oui au ménage réalisé par un professionnel et osez confier
            votre{" "}
            <a
              className="underline font-medium cursor-pointer text-black"
              href=""
            >
              repassage à domicile
            </a>{" "}
            à une aide ménagère. Soyez rassurés, les personnes organisées font
            aussi régulièrement appel à des hommes ou femmes de ménage compétents
            pour s'occuper de leur intérieur.
          </p>
        </div>
        {/* Box 2 */}
        <div className="border border-gray-200 p-5 rounded-xl">
          <h2 className="text-[15px] font-bold text-gray-900 mb-3">
            Pourquoi faire confiance à Wecasa dans le cadre d’un service de ménage à domicile ?
          </h2>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Confier les clés de son domicile n'est pas toujours évident. Il ne
            s'agit pas de faire entrer le premier inconnu croisé sur votre chemin
            pour faire votre ménage. Avant de se lancer dans l'aventure, il est
            important d'être rassuré et en confiance. Pour que vous laissiez
            votre maison ou appartement les yeux fermés, Wecasa a mis au point un
            processus de sélection pointu et rigoureux.
          </p>

          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Comment sont sélectionnés les hommes et femmes de ménage Wecasa ?
          </p>

          <div className="text-gray-800 leading-relaxed text-[15px] mb-3 pl-5">
            <ul className="list-disc pl-5">
              <li>
                <span>Un statut de professionnel indépendant</span>
              </li>
              <li>
                <span>
                  Un agrément services à la personne donnant droit au crédit
                  d’impôt 50 %
                </span>
              </li>
              <li>
                <span>Un contrôle du casier judiciaire</span>
              </li>
              <li>
                <span>
                  Des formations proposées mensuellement pour améliorer certaines
                  tâches
                </span>
              </li>
            </ul>
          </div>

          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            À l'instar de la garde d'enfants et des autres services Wecasa, les
            prestations de ménage à domicile et de repassage sont assurés par
            Wecasa pour tous les dommages matériels et corporels. Vous pouvez
            souffler. Vous recherchez une femme de ménage pour un{" "}
            <a
              className="underline font-medium text-black cursor-pointer"
              href=""
            >
              grand nettoyage appartement
            </a>{" "}
            ? Faites confiance à Wecasa et réservez votre session ménage !
          </p>
        </div>
        {/* Box 3 */}
        <div className="border border-gray-200 p-5 rounded-xl">
          <h2 className="text-[15px] font-bold text-gray-900 mb-3">
            Une session Wecasa Ménage à Domicile : comment ça fonctionne ?
          </h2>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Vous êtes à la recherche d'un service de ménage à domicile pour votre maison ou votre appartement ? Wecasa met un point d'honneur à proposer un site simple, clair et intuitif. Il y a aussi l'application Wecasa ménage idéale quand vous êtes sur votre téléphone.
          </p>

          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Comment réserver votre prestation de ménage-repassage partout en France ?
          </p>

          <div className="text-gray-800 leading-relaxed text-[15px] mb-3 pl-5">
            <ol className="list-decimal pl-5 ">
              <li>
                <span>Indiquer son besoin sur Wecasa.fr : ménage et/ou repassage.</span>
              </li>
              <li>
                <span>
                  Préciser le nombre d'heures de ménage et la nature de la
                </span>
              </li>
              <li>
                <span>Entrer son adresse et l'heure du rendez-vous souhaitée.</span>
              </li>
              <li>
                <span>
                  Confirmer sa réservation en indiquant son numéro de carte bancaire (à savoir : le débit intervient une fois la prestation effectuée).
                </span>
              </li>
              <li>
                <span>
                  Le jour du rendez-vous, un homme ou une femme de ménage se présente à votre domicile et est attentif à vos consignes et attentes. Le but étant de vous apporter entière satisfaction.
                </span>
              </li>
              <li>
                <span>
                  En cas de prestations régulières, n'hésitez pas à confier les clefs au professionnel (cela vous évitera d'être présent à chaque fois).
                </span>
              </li>
            </ol>
          </div>


          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Autre avantage : la liberté ! Vous n'êtes pas engagé avec Wecasa… Même dans le cas de prestations régulières. Vous avez la possibilité d'annuler les prestations sans frais jusqu'à 24 heures avant. Vous pouvez également choisir de changer de professionnel, d'ajouter des heures ou d'en supprimer. C'est vous qui décidez !
          </p>

          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Les services Wecasa ménage-repassage sont disponibles dans toute la France. Il vous suffit d'entrer votre code postal pour savoir si des professionnels sont disponibles dans votre ville.
          </p>


          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Découvrez <a className="underline font-medium text-black cursor-pointer" href="">comment préparer votre première prestation de ménage à domicile.</a>
          </p>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Besoin d'idées pour votre prochaine prestation de ménage-repassage à domicile ?
          </p>

          <div className="text-gray-800 leading-relaxed text-[15px] mb-3 pl-5">
            {ServiceLinkData.map((item, index) => (
              <ul key={index} className="list-disc leading-5 pl-5">
                <li className="underline text-black text-[15px] font-medium">
                  <Link href={item.link}>{item.title}</Link>
                </li>

              </ul>
            ))}
          </div>


        </div>


        {/* Secend Colum */}
        {/* Box 4*/}
        <div className="border border-gray-200 p-4 rounded-xl">
          <h2 className="text-[15px] font-bold text-gray-900 mb-3">
            Vous souhaitez tout savoir sur le crédit d'impôt ménage de 50% avec Wecasa ?
          </h2>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            En passant par Wecasa, vous bénéficiez d'un <a className="text-black font-medium underline" href="">crédit d'impôt de 50 %</a> sur chaque prestation ménage. Toutes nos aide-ménagères sont déclarées Service à la Personne par la Direction Générale des Entreprises.
          </p>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Concrètement, vous retrouvez dans votre espace personnel une facture de chaque prestation ainsi qu’un reçu fiscal annuel indiquant le montant total dépensé et votre droit au crédit d’impôt. Idéal pour les allergiques à l'administratif !
          </p>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Lors de votre déclaration de revenus, il est important de déclarer le montant des prestations achetées sur Wecasa Ménage durant l'année :
          </p>

          <div className="text-gray-800 leading-relaxed text-[15px] mb-3 pl-5">
            <ul className="list-disc pl-5">
              <li>
                <span>
                  Si vous êtes imposable, vous obtenez une réduction d’impôt de 50% du prix des prestations.
                </span>
              </li>
              <li>
                <span>Sinon, le Trésor public vous rembourse 50% du prix des prestations.</span>
              </li>
            </ul>
          </div>

          <p className="text-gray-800 leading-relaxed text-[15px] mb-3"><strong className="text-black">NOUVEAU ! L'avance immédiate du crédit d'impôt est disponible.</strong> Vous pouvez y souscrire et vous ne payerez alors que 50% du montant de vos sessions ménage ! Comment cela se passe ? Le lendemain de chaque session l’URSSAF vous prélève de 50% du montant total (sous réserve d'éligibilité aux avantages fiscaux) et paie directement votre aide ménagère.</p>
        </div>
        {/* Box 5*/}
        <div className="border border-gray-200 p-4 rounded-xl">
          <h2 className="text-[15px] font-bold text-gray-900 mb-3">
            En bref, le service Wecasa Ménage c'est :
          </h2>
          <div className="text-gray-800 leading-relaxed text-[15px] mb-3 pl-5">
            <ul className="list-disc pl-5">
              <li>
                <span>Des hommes et des femmes de ménage fiables et efficaces</span>
              </li>
              <li>
                <span>
                  Des professionnels choisis rigoureusement
                </span>
              </li>
              <li>
                <span>L'assurance d'avoir les meilleurs hommes ou femmes de ménage grâce aux notes et aux avis des clients</span>
              </li>
              <li>
                <span>
                  Une réservation simple et rapide en quelques clics
                </span>
              </li>
              <li>
                <span>
                  Une réservation simple et rapide en quelques clics
                </span>
              </li>
              <li>
                <span>
                  La possibilité de tout faire en ligne
                </span>
              </li>
              <li>
                <span>
                  Aucune démarche administrative
                </span>
              </li>
              <li>
                <span>
                  Un crédit d’impôt de 50% sur votre facture
                </span>
              </li>
              <li>
                <span>
                  Pas de durée d’engagement
                </span>
              </li>
            </ul>
          </div>
        </div>
        {/* Box 6*/}
        <div className="border border-gray-200 p-4 rounded-xl">
          <h2 className="text-[15px] font-bold text-gray-900 mb-3">
            Comment réserver un service de ménage à domicile urgent près de chez moi ?
          </h2>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Vous avez une urgence ménage et vous cherchez une entreprise de ménage sérieuse pour un service rapide ? Optez pour Wecasa ! Réserver un service de ménage à domicile urgent n'a jamais été aussi simple. En quelques clics, nos professionnels interviennent rapidement pour faire briller votre intérieur, même en dernière minute.
          </p>
        </div>


        {/* 3rd Colum */}
        {/* Box 7*/}
        <div className="border border-gray-200 p-4 rounded-xl">
          <h2 className="text-[15px] font-bold text-gray-900 mb-3">
            Vous êtes à la recherche de services de ménage ponctuel ou régulier ?
          </h2>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            L'avantage de l'application femme de ménage Wecasa et du site Wecasa.fr est de proposer des prestations de <a className="text-black underline font-medium" href="">ménage ponctuelles</a> ou régulières. C'est le client qui choisit tout : fréquence, durée, rien n'est imposé ! Locataires ou propriétaires partout en France, profitez de prestations de repassage et/ou de ménage.
          </p>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Pour une première session ménage, n'hésitez pas à faire la liste de ce dont vous avez besoin. Puis faites le tour des différentes pièces avec votre <strong className="text-black">aide ménagère.</strong> C'est indispensable la première fois pour un service efficace mais réaliste
          </p>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Des idées de nettoyage appartement ou maison :
          </p>
          <div className="text-gray-800 leading-relaxed text-[15px] mb-3 pl-5">
            <ul className="list-disc pl-5">
              <li>
                <span>Nettoyage des sols (aspirateur et serpillière)</span>
              </li>
              <li>
                <span>
                  Nettoyage des murs
                </span>
              </li>
              <li>
                <span>Nettoyage des sanitaires</span>
              </li>
              <li>
                <span>
                  Nettoyage de la cuisine sans oublier l'électro-ménager
                </span>
              </li>
              <li>
                <span>
                  Nettoyage de toutes les fenêtres et des vitres
                </span>
              </li>
              <li>
                <span>
                  Nettoyage des portes
                </span>
              </li>
              <li>
                <span>
                  Dépoussiérer tous les meubles…
                </span>
              </li>
            </ul>
          </div>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
          Pour une prestation ponctuelle, de nombreuses personnes optent pour les tâches qu'on a tendance à oublier… La femme de ménage à domicile répond présent pour assurer un ménage de printemps ! Les prestations régulières se concentrent plus sur les tâches du quotidien, pour profiter du lundi au dimanche d'une maison rangée et nettoyée. Oubliez les disputes avec votre moitié et les petites "guéguerres" liées à la <a className="text-black underline font-medium" href="">répartition des tâches ménagères !</a> 
          </p>

          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
          Et on en parle du <a className="text-black underline font-medium" href=""> ménage avant un état des lieux</a>  ? C'est un peu le cauchemar de toutes les personnes qui rendent une location ! Qui n'a jamais eu l'angoisse de ne pas revoir sa caution ? Pour mettre toutes les chances de son côté, optez pour une  <a className="text-black underline font-medium" href="">femme de ménage lors de votre déménagement</a>  pour réaliser un ménage à domicile complet en profondeur, des aérations au réfrigérateur.
          </p>
        </div>
        {/* Box 8*/}
        <div className="border border-gray-200 p-4 rounded-xl">
          <h2 className="text-[15px] font-bold text-gray-900 mb-3">
            Combien coûte une session de nettoyage Wecasa  jj ?
          </h2>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Le <a className="text-black font-medium underline" href="">prix d'une session ménage</a> avec un pro Wecasa varie en fonction du temps qu'il faut pour nettoyer votre chez vous. Cela se base sur la taille de votre maison, le nombre de pièces et de l'état du logement.
          </p>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            On s'efforce de proposer un prix juste. Et grâce au crédit d'impôt et à son service d'avance immédiate, nous parvenons à proposer des tarifs abordables. Tout ça en rémunérant nos pros du dépoussiérage comme ils le méritent !
          </p>
          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Notre tarif horaire commence à 26,90 €/h, tarif qui est à diviser de moitié grâce au crédit d'impôt !
          </p>

          <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
            Si vous souhaitez <a className="text-black font-medium underline" href="">obtenir un devis de nettoyage,</a> visitez notre page dédiée et découvrez combien de temps votre logement demande pour pouvoir briller comme un sou neuf..</p>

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

export default About;
