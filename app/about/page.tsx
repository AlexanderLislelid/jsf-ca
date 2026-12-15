import FeaturesCard from "@/components/cards/FeaturesCard";
import { Info, MessageCircle, ShoppingBag, Zap } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-12 mt-20 mb-20 items-center max-w-5xl mx-auto px-6">
      <div className="flex flex-col gap-3 items-center text-center max-w-2xl">
        <h1 className="text-3xl md:text-4xl font-bold flex items-center justify-center gap-2">
          About Us <Info className="text-green-600" />
        </h1>
        <p className="text-gray-500">
          Next-Aisle is an online store built for people who want a simple,
          no-fuss shopping experience.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        <FeaturesCard
          icon={ShoppingBag}
          title="Everything in one place"
          info="A wide range of products in one store, making it easy to browse, compare, and find exactly what you're looking for."
        />
        <FeaturesCard
          icon={Zap}
          title="Fast and reliable"
          info="A simple, no-fuss shopping experience, from searching for products to checking out."
        />
        <FeaturesCard
          icon={MessageCircle}
          title="We listen"
          info="We are always working to improve our selection and service, and we'd love to hear from you."
        />
      </div>

      <div className="flex flex-col gap-4 items-center text-center">
        <p className="text-gray-600">Have questions or feedback?</p>
        <Link
          href="/contact"
          className="rounded-lg bg-green-600 px-6 py-3 font-medium text-white hover:bg-green-700 transition-colors"
        >
          Contact us
        </Link>
      </div>
    </div>
  );
}
