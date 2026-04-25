import DiseaseList from "@/components/disease/disease-list";
import { diseases } from "@/lib/data";

export default function DiseasesPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:px-6 md:py-12">
      <div className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
          Knowledge
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-lg text-muted-foreground">
          Educate yourself about various plant diseases and general care techniques.
        </p>
      </div>
      <DiseaseList allDiseases={diseases} />
    </div>
  );
}
