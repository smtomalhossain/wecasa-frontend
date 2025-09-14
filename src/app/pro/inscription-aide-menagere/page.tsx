import { clientsReviewData } from "@/assets/data/find-clients/clientsReviewData";
import FindClientsFooter from "@/assets/data/find-clients/FindClientFooter";
import ClientServiceCards from "@/components/FindClients/ClientServiceCard";
import ClientsReview from "@/components/FindClients/ClientsReview";
import FindClientsHero from "@/components/FindClients/FindClientsHero";
import HowItWorks from "@/components/FindClients/HowItWorks";
import YourQuestions from "@/components/FindClients/YourQuestions";

const FindClientsPage = () => {
    return (
        <>
            <FindClientsHero />
            <HowItWorks />
            <YourQuestions/>
            <ClientsReview data={clientsReviewData}/>
            <ClientServiceCards/>
            <FindClientsFooter />

        </>
    );
}

export default FindClientsPage;
