import CardFlow from "@/components/VisitingCard/CardFlow";

export const metadata = {
  title: "Design Your Visiting Card | Drushti Business Solutions",
  description: "Customize your professional visiting card with our easy-to-use editor.",
};

export default function VisitingCardPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center">Customize Your Visiting Card</h1>
        <CardFlow />
      </div>
    </div>
  );
}
