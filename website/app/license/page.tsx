import { JsonLd } from "@/components/blocks/json-ld";
import { DocumentSection } from "@/components/sections/document";
import { pageMeta } from "@/lib/meta";
import { APP_ID, SITE, graph } from "@/lib/site";

const TITLE = "Gridbolt licensing: Apache License 2.0 and third-party notices";
const DESCRIPTION = "Gridbolt application code is licensed under the Apache License 2.0 (Apache-2.0) with an explicit patent grant and zero CLA required. Read the full license, third-party notices, and historical release policy.";

export const metadata = pageMeta("/license", TITLE, DESCRIPTION);

const schema = graph({
  "@type": "WebPage", name: "Gridbolt licensing", url: `${SITE}/license/`,
  description: "Apache License 2.0 for Gridbolt-owned application code; third-party notices preserved.",
  about: { "@id": APP_ID },
});

export default function Page() {
  return (
    <>
      <JsonLd data={schema} />
      <DocumentSection fragment="license" />
    </>
  );
}
