import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import MainLayout from "@/components/MainLayout";

const NotFound = () => {
  return (
    <MainLayout>
      <Helmet>
        <title>Page Not Found – Ramble 66</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <section className="bg-route66-background py-20 px-4">
        <div className="max-w-xl mx-auto text-center bg-[#FEFAF2] border-2 border-solid border-[#6B4C38] rounded-sm p-8 shadow-[4px_4px_0_0_rgba(0,0,0,0.2)]">
          <p className="font-special-elite uppercase tracking-widest text-sm text-[#C0392B] mb-2">
            Error 404
          </p>
          <h1 className="font-playfair text-3xl md:text-4xl font-bold text-[#3D2B1F] mb-4">
            Looks like we took a wrong turn
          </h1>
          <p className="text-[#3D2B1F]/80 mb-6">
            I can't find that page anywhere on the Mother Road. Let's get you back on the route.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center bg-[#C0392B] hover:bg-[#922B21] text-white font-special-elite px-6 py-3 rounded-sm border-2 border-solid border-[#C0392B] shadow-[4px_4px_0_0_rgba(0,0,0,0.2)] transition-colors"
            >
              Back to the homepage
            </Link>
            <Link
              to="/explore"
              className="inline-flex items-center bg-[#FEFAF2] hover:bg-[#F5EDD8] text-[#3D2B1F] font-special-elite px-6 py-3 rounded-sm border-2 border-solid border-[#6B4C38] shadow-[4px_4px_0_0_rgba(0,0,0,0.2)] transition-colors"
            >
              Explore all stops
            </Link>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default NotFound;
