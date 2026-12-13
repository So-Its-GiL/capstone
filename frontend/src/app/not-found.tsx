import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";

export default function NotFound() {
  return (
    <>
      <PageHero eyebrow="404" title="Page not found" subtitle="Mukhang lumihis ang tren. Balik tayo sa station." compact>
        <Button href="/" size="md">
          Back to home
        </Button>
      </PageHero>
      <div style={{ height: 80 }} />
    </>
  );
}
