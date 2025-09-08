import Marquee from "react-fast-marquee";
import PageLayout from "@/components/layout/PageLayout";

const BreakingNews = () => {
    return (
        <PageLayout variant="full-width">
            <Marquee>
                <p className="bg-[rgb(234,102,63)] text-white p-2 py-5">
<strong>Breaking News :</strong>
<strong>Paris</strong>, ouverture d&apos;un musée dédié aux coupes de cheveux des années 80 - <strong>Strasbourg</strong>, un homme traverse la ville déguisé en licorne après un massage à domicile qui l&apos;aurait rendu, selon ses dires, &quot;aussi léger qu&apos;un arc-en-ciel&quot;. - <strong>Bordeaux</strong>, un couple renonce au divorce après avoir trouvé leur aide ménagère sur Wecasa - <strong>Toulon</strong>, du rififi chez le coiffeur : il voulait la coupe de Brad Pitt, il ressemble à Donald Trump - <strong>Rouen</strong>, un homme arrêté pour avoir relancé la mode de la coupe mulet - <strong>Londres</strong>, une étude prouve que porter un vernis à ongles orange rend aussi aimable que de manger un kilo de carottes - <strong>Nantes</strong>, une famille bat le record du monde de la plus haute pile de vaisselle dans l&apos;évier : 3,4 mètres - <strong>Lyon</strong>, une femme quitte son mari coiffeur au motif qu&apos;il &quot;ne manque pas d&apos;hair !&quot; - <strong>Caen</strong>, un couple renonce à son tour du monde après avoir découvert les services de bien-être à domicile Wecasa
</p>
            </Marquee>
        </PageLayout>
    );
}

export default BreakingNews;
