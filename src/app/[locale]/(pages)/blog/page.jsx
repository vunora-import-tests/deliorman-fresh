/* eslint-disable */
// Added by Vunora: your blog list. You can edit this file.
import { getPathname, Link } from "../../../../i18n/navigation";
import { fetchPosts, fetchTerms, vunoraLocale } from "../../../../lib/vunora";
import PageBanner from "@components/PageBanner";
import styles from "./VunoraBlog.module.css";
const ENGLISH = { "all": "All", "none": "No posts yet.", "down": "Posts are not available right now. Please try again in a few minutes.", "newer": "Newer posts", "older": "Older posts", "pages": "Pages", "filters": { "Category": "Category", "Tag": "Tag" } };
const WORDS = {
    bg: { "all": "Всички", "none": "Все още няма публикации.", "down": "Публикациите не са достъпни в момента. Опитайте отново след няколко минути.", "newer": "По-нови публикации", "older": "По-стари публикации", "pages": "Страници", "filters": { "Category": "Категория", "Tag": "Етикет" } },
    tr: { "all": "Tümü", "none": "Henüz yazı yok.", "down": "Yazılar şu anda görüntülenemiyor. Lütfen birkaç dakika sonra tekrar deneyin.", "newer": "Daha yeni yazılar", "older": "Daha eski yazılar", "pages": "Sayfalar", "filters": { "Category": "Kategori", "Tag": "Etiket" } },
};
function wordsIn(language) {
    return WORDS[language.split('-')[0] ?? ''] ?? ENGLISH;
}
const BLOG_PATH = "/blog";
const BLOG_TITLE = "Blog";
const FEED = "post";
function postExcerpt(post) {
    const excerpt = post['excerpt'];
    const description = post['description'];
    return (typeof excerpt === 'string' && excerpt.trim()) ||
        (typeof description === 'string' && description.trim()) || undefined;
}
const PAGE_SIZE = 12;
const FILTERS = [{ "param": "category", "label": "Category", "taxonomy": "category" }, { "param": "tag", "label": "Tag", "taxonomy": "tag" }];
function firstValue(value) {
    return (Array.isArray(value) ? value[0] : value) ?? '';
}
/** The list's address with these choices, so a filter or page is a plain link. */
function listHref(picked, page) {
    const parts = [];
    for (const f of FILTERS) {
        const v = picked[f.param];
        if (v)
            parts.push(encodeURIComponent(f.param) + '=' + encodeURIComponent(v));
    }
    if (page > 1)
        parts.push('page=' + String(page));
    return parts.length ? BLOG_PATH + '?' + parts.join('&') : BLOG_PATH;
}
function readQuery(query) {
    const page = Math.max(1, Math.trunc(Number(firstValue(query['page']))) || 1);
    const picked = {};
    for (const f of FILTERS) {
        const v = firstValue(query[f.param]);
        if (v)
            picked[f.param] = v;
    }
    return { page, picked };
}
const SITE_LANGUAGE = "bg";
function dateIn(value, language) {
    if (typeof value !== 'string' || !value)
        return '';
    const d = new Date(value);
    if (Number.isNaN(d.getTime()))
        return '';
    const format = { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' };
    try {
        return d.toLocaleDateString(language, format);
    }
    catch {
        return d.toLocaleDateString(SITE_LANGUAGE, format);
    }
}
// A publish refreshes this list at once; this is the fallback.
export const revalidate = 60;
/** What a shared link to this page shows. The site's own name and picture stay where the page has none. */
function sharedCard(from, page) {
    const { title, description, url, image } = page;
    return {
        openGraph: { title, description, url, siteName: from.openGraph?.siteName, images: image ? [image] : from.openGraph?.images },
        twitter: { card: from.twitter?.card, title, description, images: image ? [image] : from.twitter?.images },
    };
}
export async function generateMetadata(props, parent) {
    const { locale } = await props.params;
    const { page } = readQuery((await props.searchParams) ?? {});
    const url = getPathname({ href: listHref({}, page), locale: locale });
    return { title: BLOG_TITLE, alternates: { canonical: url }, ...sharedCard(await parent, { url, title: BLOG_TITLE }) };
}
export default async function VunoraBlogListPage(props) {
    const { locale } = await props.params;
    const language = vunoraLocale(locale);
    const postDate = (value) => dateIn(value, language);
    const words = wordsIn(language);
    const { page, picked } = readQuery((await props.searchParams) ?? {});
    const [{ data: posts }, { data: next }, termLists] = await Promise.all([
        fetchPosts({ type: FEED, page, limit: PAGE_SIZE, filters: picked, locale: language }),
        // The next page, read only to know whether "Older posts" leads anywhere.
        fetchPosts({ type: FEED, page: page + 1, limit: PAGE_SIZE, filters: picked, locale: language }),
        Promise.all(FILTERS.map((f) => fetchTerms({ type: FEED, taxonomy: f.taxonomy }))),
    ]);
    const hasOlder = posts !== null && next !== null && next.length > 0;
    const terms = termLists.map((t) => t.data ?? []);
    return (<>
      <div id={"tst-dynamic-banner"} className={"tst-dynamic-banner"}>
        <PageBanner pageTitle={(BLOG_TITLE).replace(/[&<>"'%{}]/g, (c) => `&#${c.charCodeAt(0)};`)} description={""} breadTitle={(BLOG_TITLE).replace(/[&<>"'%{}]/g, (c) => `&#${c.charCodeAt(0)};`)}/>
      </div>
      <div id={"tst-dynamic-content"} className={"tst-dynamic-content"}>
        <div className={"tst-content-frame"}>
          <div className={"tst-content-box"}>
            <div className={"container tst-p-60-60"}>
              <div className={"row"}>
                <div className={"col-lg-10 offset-lg-1"}>
                  <div className={styles['vunoraBlog']}>
                    {FILTERS.map((f, i) => terms[i] && terms[i].length > 0 ? (<nav key={f.param} aria-label={words.filters[f.label] ?? f.label}>
                          <p>{words.filters[f.label] ?? f.label}</p>
                          <ul>
                            <li>
                              <Link href={listHref({ ...picked, [f.param]: '' }, 1)} aria-current={picked[f.param] ? undefined : 'page'}>{words.all}</Link>
                            </li>
                            {terms[i].map((t) => (<li key={t.slug}>
                                <Link href={listHref({ ...picked, [f.param]: t.slug }, 1)} aria-current={picked[f.param] === t.slug ? 'page' : undefined}>{t.title}</Link>
                              </li>))}
                          </ul>
                        </nav>) : null)}
                    {posts === null ? (<p>{words.down}</p>) : posts.length === 0 ? (<p>{words.none}</p>) : (<ul>
                        {posts.map((post) => (<li key={post.id}>
                            <article>
                              <h2>
                                <Link href={BLOG_PATH + '/' + post.slug}>{post.title ?? post.slug}</Link>
                              </h2>
                              {postDate(post.publishedAt) ? <time dateTime={String(post.publishedAt)}>{postDate(post.publishedAt)}</time> : null}
                              {postExcerpt(post) ? <p>{postExcerpt(post)}</p> : null}
                            </article>
                          </li>))}
                      </ul>)}
                    {page > 1 || hasOlder ? (<nav data-pages aria-label={words.pages}>
                        {page > 1 ? <Link href={listHref(picked, page - 1)}>{words.newer}</Link> : null}
                        {hasOlder ? <Link href={listHref(picked, page + 1)}>{words.older}</Link> : null}
                      </nav>) : null}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>);
}
