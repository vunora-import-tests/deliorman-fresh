import React, { Suspense } from "react";
import { getLocale } from "next-intl/server";

import ScrollHint from "@layouts/scroll-hint/Index";
import Divider from "@layouts/divider/Index";

import PageBanner from "@components/PageBanner";
import ServiceItem from "@components/services/ServiceItem";
import CallToActionSection from "@components/sections/CallToAction";
import SubscribeSection from "@components/sections/Subscribe";
import { buildAlternates } from "@/src/i18n/seo";

import { getLegacyPageCopy } from "../pageCopy";
import { fetchPage, readFields, vunoraLocale, VunoraSections } from "../../../../lib/vunora";

export async function generateMetadata() {
  const locale = await getLocale();
  const copy = getLegacyPageCopy("services", locale);

  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: buildAlternates("/services", locale),
    robots: { index: false, follow: false },
    openGraph: {
      title: copy.metaTitle,
      description: copy.metaDescription,
      type: "website",
    },
  };
}

async function Services() {
  const { data: cmsPage } = await fetchPage("services", vunoraLocale(await getLocale()));
  const f = readFields(cmsPage);
  const locale = await getLocale();
  const copy = getLegacyPageCopy("services", locale);

  const sections = {
    tst_dynamic_banner: (f) => (
      /* vunora-anchor: fragment[0]/div[0] */
      <div id="tst-dynamic-banner" className="tst-dynamic-banner">
        <PageBanner
          pageTitle={f.page_title_1 ?? copy.pageTitle}
          description={f.page_description_1 ?? copy.pageDescription}
          breadTitle={f.bread_title_1 ?? copy.breadTitle}
        />
      </div>
    ),
    tst_dynamic_content: (f) => (
      /* vunora-anchor: fragment[0]/div[1] */
      <div id="tst-dynamic-content" className="tst-dynamic-content">
        <div className="tst-content-frame">
          <div className="tst-content-box">
            <div className="container tst-p-60-0">
              <ScrollHint />

              <ServiceItem
                content={
                  {
                    "subtitle": "Services",
                    "title": "A cozy place created <br>by leading designers",
                    "description": "Assumenda possimus eaque illo iste, autem. Porro eveniet, autem ipsam vitae amet repellat repudiandae tenetur, quod corrupti consectetur cum? Repudiandae dignissimos fugiat sit nam. Tempore aspernatur quae repudiandae dolorem, beatae dolorum, praesentium itaque et quam quaerat. Cumque, consequatur!"
                  }
                }
                button={
                  {
                    "label": "Read more",
                    "link": "/about"
                  }
                }
                image={
                 {
                  "url": "/img/services/1.webp",
                  "alt": "cover"
                 } 
                }
                rowReverse={1}
              />
              
              <Divider />

              <ServiceItem
                content={
                  {
                    "subtitle": "Services",
                    "title": "Fresh ingredients <br>from organic farms",
                    "description": "Assumenda possimus eaque illo iste, autem. Porro eveniet, autem ipsam vitae amet repellat repudiandae tenetur, quod corrupti consectetur cum? Repudiandae dignissimos fugiat sit nam. Tempore aspernatur quae repudiandae dolorem, beatae dolorum, praesentium itaque et quam quaerat. Cumque, consequatur!"
                  }
                }
                button={
                  {
                    "label": "Read more",
                    "link": "/about"
                  }
                }
                image={
                 {
                  "url": "/img/services/2.webp",
                  "alt": "cover"
                 } 
                }
              />
              
              <Divider />
              
              <ServiceItem
                content={
                  {
                    "subtitle": "Services",
                    "title": "12 wonderful years <br>of experience",
                    "description": "Assumenda possimus eaque illo iste, autem. Porro eveniet, autem ipsam vitae amet repellat repudiandae tenetur, quod corrupti consectetur cum? Repudiandae dignissimos fugiat sit nam. Tempore aspernatur quae repudiandae dolorem, beatae dolorum, praesentium itaque et quam quaerat. Cumque, consequatur!"
                  }
                }
                button={
                  {
                    "label": "Read more",
                    "link": "/about"
                  }
                }
                image={
                 {
                  "url": "/img/services/3.webp",
                  "alt": "cover"
                 } 
                }
                rowReverse={1}
              />

            </div>
          </div>
        </div>
        <CallToActionSection />
        <div className="tst-content-frame">
          <div className="tst-content-box">
            <div className="container tst-p-60-60">
              <SubscribeSection />
            </div>
          </div>
        </div>
      </div>
    ),
  }
  return (
    <>
      <VunoraSections page={cmsPage} fields={f} sections={sections} fallback={['tst_dynamic_banner', 'tst_dynamic_content']} />
    </>
  );
};
export default Services;
