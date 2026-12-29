# URL migration audit

The migration uses the live sitemap and WordPress inventory retrieved on 14 December 2026. It retains relevant existing business addresses and excludes unrelated demo, marketing and wine content as instructed.

- Existing page-sitemap addresses reviewed: 75
- Relevant existing business URLs retained at the same paths: 72
- Additional relevant overview/destination pages: 4
- Original titles, descriptions, robots directives and canonical URLs are preserved for the 72 retained addresses.
- Every retained page is generated as complete HTML.
- Existing misspellings remain unchanged, including `/nothern-africa/` and `/mitsubish-spare-parts/`.

## Relevant additional pages

- `/generator-supplier-in-philippines/`
- `/africa/`
- `/products/`
- `/water-pumping-solution/`

## Redirects

Only these non-sitemap aliases redirect to an existing relevant page:

| Alias | Existing destination | HTTP |
| --- | --- | --- |
| `/generator-supplier-in-kuwait/` | `/generator-suppliers-in-kuwait/` | 301 |
| `/perkins-generator/` | `/perkins-generators/` | 301 |

No retained sitemap URL is redirected.

## Excluded content

| Existing path | Reason |
| --- | --- |
| `/calculator/` | Empty utility page; no relevant calculator currently exists |
| `/wine/` | Unrelated wine content |
| `/shop-with-agencies/` | Unrelated digital marketing directory |
| `/2022/11/10/4237/` | Unrelated marketing demo / legacy post |
| `/2022/05/18/sources-for-digital-marketing/` | Unrelated marketing demo / legacy post |
| `/2022/05/18/stories-about-digital-marketing/` | Unrelated marketing demo / legacy post |
| `/2022/05/18/digital-marketing-explained/` | Unrelated marketing demo / legacy post |
| `/2022/05/18/the-big-thing-in-digital-marketing/` | Unrelated marketing demo / legacy post |
| `/2022/05/18/will-digital-marketing-ever-rule/` | Unrelated marketing demo / legacy post |
| `/2022/05/18/digital-marketing-expectations/` | Unrelated marketing demo / legacy post |
| `/category/branding/` | Archive of excluded legacy marketing content |
| `/category/marketing/` | Archive of excluded legacy marketing content |
| `/category/media/` | Archive of excluded legacy marketing content |
| `/category/seo/` | Archive of excluded legacy marketing content |
| `/category/uncategorized/` | Archive of excluded legacy marketing content |
| `/author/accurate/` | Archive of excluded legacy marketing content |
| `/blog-digital-marketing-agency-v1/` | Unrelated digital marketing demo blog landing page |

Excluded pages are not generated or listed in the new sitemap. Unknown and excluded paths receive a 404 response in the production preview. WordPress template query URLs are not added as pages or sitemap entries.

## Sitemap files

The production build generates `sitemap_index.xml`, `sitemap.xml` and `page-sitemap.xml`. The index now lists only the relevant business-page sitemap. The old marketing post, category, author and WordPress template sitemaps are not carried over.

## Verification

`npm run build` checks every preserved URL against the original inventory, including its rendered content, title, description, canonical and sitemap entry. `npm run check:urls` repeats this contract check.

The production preview was tested with 96 HTTP requests: 76 business pages, 17 excluded paths, 2 redirects and an unknown URL. All expected statuses passed.

## Deployment

Deploy the contents of `dist/`. The included `_redirects` file provides the two 301 redirects and a 404 fallback on compatible static hosts. `npm run preview` serves the generated pages with those statuses using the included Node server. Other hosting environments must apply the same redirect and 404 rules.

The later SEO structure/content phase remains deferred. The audit retains existing metadata as a migration baseline, including any existing wording that needs later improvement.
