import Link from 'next/link';
import React from 'react';
  
export interface AboutCardData {
  id: string;
    title: string;
  content: React.ReactNode;
}

export const PartnerLinkData = [
  { title: "Femme de ménage à Paris", link: "/" },
  { title: "Femme de ménage à Marseille", link: "/" },
  { title: "Femme de ménage à Lyon", link: "/" },
  { title: "Femme de ménage à Toulouse", link: "/" },
  { title: "Femme de ménage à Nice", link: "/" },
  { title: "Femme de ménage à Nantes", link: "/" },
  { title: "Femme de ménage à Strasbourg", link: "/" },
  { title: "Femme de ménage à Montpellier", link: "/" },
  { title: "Femme de ménage à Bordeaux", link: "/" },
  { title: "Femme de ménage à Lille", link: "/" },
  { title: "Femme de ménage à Rennes", link: "/" },
  { title: "Femme de ménage à Grenoble", link: "/" },
];

export const ServiceLinkData = [
  { title: "Comment sont sélectionnés les femmes et hommes de ménage ?", link: "/" },
  { title: "Comment remplacer une femme de ménage en cas d'imprévu ?", link: "/" },
  { title: "Quels sont les avantages de l'aide ménage \"au noir\" ?", link: "/" },
  { title: "Comment organiser un grand nettoyage de printemps ?", link: "/" },
  { title: "Comment préparer un ménage de fin de bail ?", link: "/" },
  { title: "Comment choisir les produits de nettoyage ?", link: "/" },
  { title: "Quel est le prix du ménage à domicile ?", link: "/" },
];

export const AboutCardsData: AboutCardData[] = [
  {
    id: "1",
    title: "Pourquoi les meilleurs hommes et femmes de ménage de France sont chez Wecasa ?",
    content: (
      <>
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
          <Link className="font-medium text-black underline cursor-pointer" href="/">
            aides ménagères
          </Link>{" "}
          sont un atout considérable au quotidien. Elles nous permettent de
          gagner du temps, dans une vie à 100 à l&apos;heure, à devoir gérer la vie
          professionnelle, notre moitié et nos enfants. Quitter le travail à 19
          heures, courir le mercredi après-midi pour emmener l&apos;aîné au sport et
          le cadet à la musique, gérer les courses et les devoirs, etc.
          Difficile d&apos;être un(e) super-héros !
        </p>

        <p className="text-gray-800 leading-relaxed text-[15px] mb-4">
          Les hommes ou femmes de ménage sont d&apos;une aide incroyable car ils
          prennent avec brio le relais de toutes les tâches ménagères. Peur de
          confier votre intérieur ? Misez sur Wecasa ! Les{" "}
          <strong className="text-black">fées du logis Wecasa ménage </strong>{" "}
          assurent chaque jour des services de nettoyage avec succès. Quand on
          y a goûté, difficile de s&apos;en passer !
        </p>

        <p className="text-gray-800 leading-relaxed text-[15px] mb-4">
          De nombreuses personnes hésitent encore à prendre un homme ou une{" "}
          <strong className="text-black">
            femme de ménage à domicile.
          </strong>{" "}
          Pourtant, leurs prestations s&apos;adressent bel et bien à tout le monde.
          Que vous soyez jeune actif, une famille monoparentale ou nombreuse,
          dites oui au ménage réalisé par un professionnel et osez confier
          votre{" "}
          <Link
            className="underline font-medium cursor-pointer text-black"
            href="/"
          >
            repassage à domicile
          </Link>{" "}
          à une aide ménagère. Soyez rassurés, les personnes organisées font
          aussi régulièrement appel à des hommes ou femmes de ménage compétents
          pour s&apos;occuper de leur intérieur.
        </p>
      </>
    ),
  },
  {
    id: "2",
    title: "Vous souhaitez tout savoir sur le crédit d'impôt ménage de 50% avec Wecasa ?",
    content: (
      <>
        <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
          En passant par Wecasa, vous bénéficiez d&apos;un <Link className="text-black font-medium underline" href="/">crédit d&apos;impôt de 50 %</Link> sur chaque prestation ménage. Toutes nos aide-ménagères sont déclarées Service à la Personne par la Direction Générale des Entreprises.
        </p>
        <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
          Concrètement, vous retrouvez dans votre espace personnel une facture de chaque prestation ainsi qu&apos;un reçu fiscal annuel indiquant le montant total dépensé et votre droit au crédit d&apos;impôt. Idéal pour les allergiques à l&apos;administratif !
        </p>
        <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
          Lors de votre déclaration de revenus, il est important de déclarer le montant des prestations achetées sur Wecasa Ménage durant l&apos;année :
        </p>

        <div className="text-gray-800 leading-relaxed text-[15px] mb-3 pl-5">
          <ul className="list-disc pl-5">
            <li>
              <span>
                Si vous êtes imposable, vous obtenez une réduction d&apos;impôt de 50% du prix des prestations.
              </span>
            </li>
            <li>
              <span>Sinon, le Trésor public vous rembourse 50% du prix des prestations.</span>
            </li>
          </ul>
        </div>

        <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
          <strong className="text-black">NOUVEAU ! L&apos;avance immédiate du crédit d&apos;impôt est disponible.</strong> Vous pouvez y souscrire et vous ne payerez alors que 50% du montant de vos sessions ménage ! Comment cela se passe ? Le lendemain de chaque session l&apos;URSSAF vous prélève de 50% du montant total (sous réserve d&apos;éligibilité aux avantages fiscaux) et paie directement votre aide ménagère.
        </p>
      </>
    ),
  },
  {
    id: "3",
    title: "Vous êtes à la recherche de services de ménage ponctuel ou régulier ?",
    content: (
      <>
        <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
          L&apos;avantage de l&apos;application femme de ménage Wecasa et du site Wecasa.fr est de proposer des prestations de <Link className="text-black underline font-medium" href="/">ménage ponctuelles</Link> ou régulières. C&apos;est le client qui choisit tout : fréquence, durée, rien n&apos;est imposé ! Locataires ou propriétaires partout en France, profitez de prestations de repassage et/ou de ménage.
        </p>
        <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
          Pour une première session ménage, n&apos;hésitez pas à faire la liste de ce dont vous avez besoin. Puis faites le tour des différentes pièces avec votre <strong className="text-black">aide ménagère.</strong> C&apos;est indispensable la première fois pour un service efficace mais réaliste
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
                Nettoyage de la cuisine sans oublier l&apos;électro-ménager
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
          Pour une prestation ponctuelle, de nombreuses personnes optent pour les tâches qu&apos;on a tendance à oublier… La femme de ménage à domicile répond présent pour assurer un ménage de printemps ! Les prestations régulières se concentrent plus sur les tâches du quotidien, pour profiter du lundi au dimanche d&apos;une maison rangée et nettoyée. Oubliez les disputes avec votre moitié et les petites &quot;guéguerres&quot; liées à la <Link className="text-black underline font-medium" href="/">répartition des tâches ménagères !</Link> 
        </p>

        <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
          Et on en parle du <Link className="text-black underline font-medium" href="/"> ménage avant un état des lieux</Link>  ? C&apos;est un peu le cauchemar de toutes les personnes qui rendent une location ! Qui n&apos;a jamais eu l&apos;angoisse de ne pas revoir sa caution ? Pour mettre toutes les chances de son côté, optez pour une  <Link className="text-black underline font-medium" href="/">femme de ménage lors de votre déménagement</Link>  pour réaliser un ménage à domicile complet en profondeur, des aérations au réfrigérateur.
        </p>
      </>
    ),
  },
  {
    id: "4",
    title: "Pourquoi faire confiance à Wecasa dans le cadre d&apos;un service de ménage à domicile ?",
    content: (
      <>
        <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
          Confier les clés de son domicile n&apos;est pas toujours évident. Il ne
          s&apos;agit pas de faire entrer le premier inconnu croisé sur votre chemin
          pour faire votre ménage. Avant de se lancer dans l&apos;aventure, il est
          important d&apos;être rassuré et en confiance. Pour que vous laissiez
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
                d&apos;impôt 50 %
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
          À l&apos;instar de la garde d&apos;enfants et des autres services Wecasa, les
          prestations de ménage à domicile et de repassage sont assurés par
          Wecasa pour tous les dommages matériels et corporels. Vous pouvez
          souffler. Vous recherchez une femme de ménage pour un{" "}
          <Link
            className="underline font-medium text-black cursor-pointer"
            href="/"
          >
            grand nettoyage appartement
          </Link>{" "}
          ? Faites confiance à Wecasa et réservez votre session ménage !
        </p>
      </>
    ),
  },
   
  {
    id: "5",
    title: "En bref, le service Wecasa Ménage c'est :",
    content: (
      <>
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
              <span>L&apos;assurance d&apos;avoir les meilleurs hommes ou femmes de ménage grâce aux notes et aux avis des clients</span>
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
                Un crédit d&apos;impôt de 50% sur votre facture
              </span>
            </li>
            <li>
              <span>
                Pas de durée d&apos;engagement
              </span>
            </li>
          </ul>
        </div>
      </>
    ),
  },
  
 
   {
    id: "6",
    title: "Combien coûte une session de nettoyage Wecasa ?",
    content: (
      <>
        <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
        Le prix d&apos;une session ménage avec un pro Wecasa varie en fonction du temps qu&apos;il faut pour nettoyer votre chez vous. Cela se base sur la taille de votre maison, le nombre de pièces et de l&apos;état du logement.
        </p>
        <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
        On s&apos;efforce de proposer un prix juste. Et grâce au crédit d&apos;impôt et à son service d&apos;avance immédiate, nous parvenons à proposer des tarifs abordables. Tout ça en rémunérant nos pros du dépoussiérage comme ils le méritent !
        </p>
        <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
        Notre tarif horaire commence à 26,90 €/h, tarif qui est à diviser de moitié grâce au crédit d&apos;impôt !
        </p>
        
        <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
        Si vous souhaitez obtenir un devis de nettoyage, visitez notre page dédiée et découvrez combien de temps votre logement demande pour pouvoir briller comme un sou neuf.
        </p>
      </>
    ),
  },
  {
    id: "7",
    title: "Une session Wecasa Ménage à Domicile : comment ça fonctionne ?",
    content: (
      <>
        <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
          Vous êtes à la recherche d&apos;un service de ménage à domicile pour votre maison ou votre appartement ? Wecasa met un point d&apos;honneur à proposer un site simple, clair et intuitif. Il y a aussi l&apos;application Wecasa ménage idéale quand vous êtes sur votre téléphone.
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
                Préciser le nombre d&apos;heures de ménage et la nature de la
              </span>
            </li>
            <li>
              <span>Entrer son adresse et l&apos;heure du rendez-vous souhaitée.</span>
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
                En cas de prestations régulières, n&apos;hésitez pas à confier les clefs au professionnel (cela vous évitera d&apos;être présent à chaque fois).
              </span>
            </li>
          </ol>
        </div>

        <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
          Autre avantage : la liberté ! Vous n&apos;êtes pas engagé avec Wecasa… Même dans le cas de prestations régulières. Vous avez la possibilité d&apos;annuler les prestations sans frais jusqu&apos;à 24 heures avant. Vous pouvez également choisir de changer de professionnel, d&apos;ajouter des heures ou d&apos;en supprimer. C&apos;est vous qui décidez !
        </p>

        <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
          Les services Wecasa ménage-repassage sont disponibles dans toute la France. Il vous suffit d&apos;entrer votre code postal pour savoir si des professionnels sont disponibles dans votre ville.
        </p>

        <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
          Découvrez <Link className="underline font-medium text-black cursor-pointer" href="/">comment préparer votre première prestation de ménage à domicile.</Link>
        </p>
        <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
          Besoin d&apos;idées pour votre prochaine prestation de ménage-repassage à domicile ?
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
      </>
    ),
  },

  {
    id: "8",
    title: "Comment réserver un service de ménage à domicile urgent près de chez moi ?",
    content: (
      <>
        <p className="text-gray-800 leading-relaxed text-[15px] mb-3">
          Vous avez une urgence ménage et vous cherchez une entreprise de ménage sérieuse pour un service rapide ? Optez pour Wecasa ! Réserver un service de ménage à domicile urgent n&apos;a jamais été aussi simple. En quelques clics, nos professionnels interviennent rapidement pour faire briller votre intérieur, même en dernière minute.
        </p>
      </>
    ),
  },
 
  
];