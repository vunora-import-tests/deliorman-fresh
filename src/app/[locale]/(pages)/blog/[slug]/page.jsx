/* eslint-disable */
// Added by Vunora: your blog post page. You can edit this file.
import { getPathname, Link } from "../../../../../i18n/navigation";
import { notFound, permanentRedirect } from 'next/navigation';
import { fetchPostBySlug, readPostBySlug, redirectTargetFor, vunoraLocale } from "../../../../../lib/vunora";
import { VunoraRichText } from "../../../../../lib/VunoraRichText";
import PageBanner from "@components/PageBanner";
import styles from "../VunoraBlog.module.css";
const ENGLISH = { "back": "Back to all posts", "by": "By" };
const WORDS = {
    bg: { "back": "Към всички публикации", "by": "Автор:" },
    tr: { "back": "Tüm yazılara dön", "by": "Yazar:" },
};
function wordsIn(language) {
    return WORDS[language.split('-')[0] ?? ''] ?? ENGLISH;
}
const BLOG_PATH = "/blog";
const FEED = "post";
function postExcerpt(post) {
    const excerpt = post['excerpt'];
    const description = post['description'];
    return (typeof excerpt === 'string' && excerpt.trim()) ||
        (typeof description === 'string' && description.trim()) || undefined;
}
export const revalidate = 60;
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
/** The post in this language. A post or a body with no translation shows in the site's own language. */
async function postIn(read, slug, language) {
    const { data: own } = await read(slug, language, FEED);
    const site = vunoraLocale(SITE_LANGUAGE);
    if (!own || language === site || (own.title && own['content']))
        return own;
    const { data: base } = await read(slug, site, FEED);
    if (!base)
        return own;
    return own.title ? { ...own, content: base['content'] } : base;
}
function coverImage(value) {
    if (!value || typeof value !== 'object')
        return null;
    const v = value;
    return typeof v.url === 'string' && v.url ? { url: v.url, alt: typeof v.alt === 'string' ? v.alt : '' } : null;
}
function authorNames(value) {
    if (!Array.isArray(value))
        return '';
    const names = [];
    for (const a of value) {
        const name = a && typeof a === 'object' ? a.name : null;
        if (typeof name === 'string' && name.trim())
            names.push(name.trim());
    }
    return names.join(', ');
}
function searchDetails(post) {
    const meta = post['meta'];
    return {
        title: (typeof meta?.title === 'string' && meta.title.trim()) || post.title || post.slug,
        description: (typeof meta?.description === 'string' && meta.description.trim()) || postExcerpt(post),
    };
}
/** What the post tells search engines, such as "noindex, follow" when its author hid it. None for the default. */
function searchRobots(meta) {
    const value = meta && typeof meta === 'object' ? meta.robots : null;
    const robots = typeof value === 'string' ? value.trim() : '';
    return robots && robots.replace(/\s+/g, '').toLowerCase() !== 'index,follow' ? robots : undefined;
}
/** An image address search engines can fetch from anywhere: a full http or https one. */
function absoluteUrl(url) {
    const lower = (url ?? '').toLowerCase();
    return lower.startsWith('https://') || lower.startsWith('http://') ? url : undefined;
}
/**
 * The post as search engines read it (schema.org BlogPosting), as the text of a
 * JSON-LD script: its title, publish date, authors and cover image, each only
 * when the post has one. None for a post with no title.
 */
function postJsonLd(post) {
    const title = post['title'];
    const headline = typeof title === 'string' ? title.trim() : '';
    if (!headline)
        return undefined;
    const data = { '@context': 'https://schema.org', '@type': 'BlogPosting', headline };
    const published = post['publishedAt'];
    if (typeof published === 'string' && published && !Number.isNaN(new Date(published).getTime())) {
        data['datePublished'] = published;
    }
    const people = [];
    const authors = post['populatedAuthors'];
    if (Array.isArray(authors)) {
        for (const a of authors) {
            const name = a && typeof a === 'object' ? a.name : null;
            if (typeof name === 'string' && name.trim())
                people.push({ '@type': 'Person', name: name.trim() });
        }
    }
    if (people.length)
        data['author'] = people;
    const meta = post['meta'];
    const shareImage = meta && typeof meta === 'object' ? meta.image : null;
    const image = absoluteUrl(coverImage(post['heroImage'])?.url) ?? absoluteUrl(coverImage(shareImage)?.url);
    if (image)
        data['image'] = [image];
    // A "<" in a value could end the script tag early.
    return JSON.stringify(data).replace(/</g, '\\u003c');
}
/** What a shared link to this page shows. The site's own name and picture stay where the page has none. */
function sharedCard(from, page) {
    const { title, description, url, image } = page;
    return {
        openGraph: { title, description, url, siteName: from.openGraph?.siteName, images: image ? [image] : from.openGraph?.images },
        twitter: { card: from.twitter?.card, title, description, images: image ? [image] : from.twitter?.images },
    };
}
export async function generateMetadata(props, parent) {
    const { locale, slug } = await props.params;
    const post = await postIn(fetchPostBySlug, slug, vunoraLocale(locale));
    if (!post)
        return {};
    const robots = searchRobots(post['meta']);
    const url = getPathname({ href: BLOG_PATH + '/' + post.slug, locale: locale });
    const details = searchDetails(post);
    const meta = post['meta'];
    const image = absoluteUrl(coverImage(meta?.image)?.url) ?? absoluteUrl(coverImage(post['heroImage'])?.url);
    return { ...details, ...(robots ? { robots } : {}), alternates: { canonical: url }, ...sharedCard(await parent, { ...details, url, image }) };
}
export default async function VunoraBlogPostPage(props) {
    const { locale, slug } = await props.params;
    const language = vunoraLocale(locale);
    const postDate = (value) => dateIn(value, language);
    const words = wordsIn(language);
    // Throws when Vunora cannot answer, so an outage is an error page, never a false "not found".
    const post = await postIn(readPostBySlug, slug, language);
    if (!post) {
        const target = await redirectTargetFor(BLOG_PATH + '/' + slug);
        if (target)
            permanentRedirect(target);
        notFound();
    }
    const cover = coverImage(post['heroImage']);
    const authors = authorNames(post['populatedAuthors']);
    const jsonLd = postJsonLd(post);
    return (<>
      <div id={"tst-dynamic-banner"} className={"tst-dynamic-banner"}>
        <PageBanner pageTitle={(post.title ?? post.slug).replace(/[&<>"'%{}]/g, (c) => `&#${c.charCodeAt(0)};`)} description={""} breadTitle={(post.title ?? post.slug).replace(/[&<>"'%{}]/g, (c) => `&#${c.charCodeAt(0)};`)}/>
      </div>
      <div id={"tst-dynamic-content"} className={"tst-dynamic-content"}>
        <div className={"tst-content-frame"}>
          <div className={"tst-content-box"}>
            <div className={"container tst-p-60-60"}>
              <div className={"row"}>
                <div className={"col-lg-10 offset-lg-1"}>
                  <div className={styles['vunoraBlog']}>
                    {jsonLd ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }}/> : null}
                    <article>
                      {postDate(post.publishedAt) ? <time dateTime={String(post.publishedAt)}>{postDate(post.publishedAt)}</time> : null}
                      {authors ? <p>{words.by} {authors}</p> : null}
                      {cover ? <img src={cover.url} alt={cover.alt}/> : null}
                      <VunoraRichText value={post['content']} fallback={postExcerpt(post) ? <p>{postExcerpt(post)}</p> : null}/>
                    </article>
                    <p>
                      <Link href={BLOG_PATH}>{words.back}</Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>);
}
