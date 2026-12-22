import { CapabilitiesPage } from "@/features/capabilities/capabilities-page";
import type { DeliveryMatrixContent } from "@/content/site/delivery-matrix";
import type { CapabilitiesCasePreview } from "@/types/application";
import type { CapabilitiesPageContent } from "@/types/site-pages";

export default function Page({
  content,
  deliveryMatrix,
  casePreviews,
}: {
  content: CapabilitiesPageContent;
  deliveryMatrix: DeliveryMatrixContent;
  casePreviews: readonly CapabilitiesCasePreview[];
}) {
  return (
    <CapabilitiesPage
      content={content}
      deliveryMatrix={deliveryMatrix}
      casePreviews={casePreviews}
    />
  );
}

export async function getStaticProps() {
  const { capabilitiesDefaultStaticProps } = await import("@/i18n/static");
  return capabilitiesDefaultStaticProps();
}
