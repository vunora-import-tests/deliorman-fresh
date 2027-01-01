import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import SearchBarModule from '@components/SearchBar';
import { fetchPage, readFields, vunoraLocale } from "../../lib/vunora";
import { getLocale } from "next-intl/server";

async function Sidebar() {
  const { data: cmsPage } = await fetchPage("search", vunoraLocale(await getLocale()));
  const f = readFields(cmsPage);
  const t = await getTranslations("searchPage");

  return (
    <>
        {/* sidebar */}
        <div className="tst-sidebar">
            <div className="tst-ib-title-frame tst-mb-30">
                <h4>{f.sidebar_heading_1 ?? t("searchSectionTitle")}</h4>
                <i className="fas fa-arrow-down" />
            </div>
            <Suspense fallback={<div>{f.sidebar_text_1 ?? t("loading")}</div>}>
                <SearchBarModule />
            </Suspense>
        </div>
        {/* sidebar end */}
    </>
  );
};
export default Sidebar;
