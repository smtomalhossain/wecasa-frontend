import Link from "next/link";

const StickyButton = () => {
  return (
    <div className="fixed bottom-0 py-4 rounded-t-4xl bg-white shadow-2xl shadow-black w-full px-4 z-40 md:hidden">
      <div className="max-w-[1161px] mx-auto">
        <div className="relative">
          <Link
            href="/home-cleaning"
            className="block w-full text-center bg-black text-white font-semibold rounded-full py-2.5 shadow-lg active:scale-[0.99] transition"
          >
            Réserver mon ménage
          </Link>
         
        </div>

        <div className="mt-2 text-center">
          <Link
            href="/house-keeping"
            className="inline-flex items-center underline gap-2 text-sm font-medium text-gray-800 hover:opacity-80"
          >
            Devenir aide ménagère Wecasa
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default StickyButton;


