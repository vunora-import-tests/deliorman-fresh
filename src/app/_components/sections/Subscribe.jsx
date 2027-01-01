"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import Data from "@data/sections/social/subscribe.json";
import AppData from "@data/app.json";
import { fetchSharedBlock, useSharedFields } from "../../../lib/vunora";
import { useLocale } from "next-intl";

const SubscribeSection = () => {
  const sb = fetchSharedBlock("1eb580cdb21764ac", { locale: useLocale() });
  const f = useSharedFields(sb.data);
  const t = useTranslations("components.subscribe");
  
  return (
    <>
        {/* subscribe */}
        <div className="tst-banner-sm">
            <div className="tst-cover-frame">
                <Image src={Data.image.url} alt={Data.image.alt} fill className="tst-cover" />
                <div className="tst-overlay"></div>
            </div>
            <div className="row align-items-center">
                <div className="col-lg-12">
                    <div className="tst-text-frame text-center">
                        <div className="tst-suptitle tst-suptitle-mobile-center tst-suptitle-center tst-text-shadow tst-white-2 tst-mb-15">{f.text_1 ?? t("subtitle")}</div>
                        <h2 className="tst-white-2 tst-text-shadow tst-mb-30">{f.heading_1 ?? t("title")}</h2>
                        <p className="tst-text tst-white-2 tst-text-shadow tst-mb-30">{f.para_1 ?? t("description")}</p>
                        <form action={AppData.settings.mailchimp.url} method="post" target="_blank">
                            <input type="email" placeholder={f.text_2 ?? t("emailPlaceholder")} name="EMAIL" required />
                            <button className="tst-btn" type="submit"><span>{f.text_3 ?? t("subscribeButton")}</span></button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
        {/* subscribe end */}
    </>
  );
};

export default SubscribeSection;