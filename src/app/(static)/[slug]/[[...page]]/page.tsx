import {notFound, permanentRedirect} from "next/navigation";
import {getPage, getPageSeo} from "@lib/getPage.server";
import TaxonomyProductsTemplate from "@templates/TaxonomyProductsTemplate";
import {
    buildTaxonomyProductsUrl,
    parseTaxonomySearchParams
} from "@services/taxonomy/taxonomy.utils";
import ProductDetailTemplate from "@templates/ProductDetailTemplate";
import {Metadata} from "next";
import PageTemplate from "@templates/PageTemplate";
import {getBaseUrl} from "@helpers/functions.server";
import ShopSingleTemplate from "@templates/ShopSingleTemplate";
import {getSettingsSSR} from "@lib/getSettings.server";
import {searchSettingByKey} from "@src/helpers";
import {LayoutBaseObject} from "@interfaces/entities/page";
import {AdvantagesLayoutObject} from "@interfaces/entities/blocks/advantages";


type Props = {
    params: Promise<{
        slug: string,
        page?: string[],
    }>,
    searchParams: Promise<Record<string, string | string[] | undefined>>,
}

const Page = async (
    {
        params,
        searchParams
    }: Props
) => {
    const { slug, page } = await params;
    const parsedSearchParams = parseTaxonomySearchParams(await searchParams);
    const currentPage = page?.length === 2 && page?.[0] === 'page'
        ? Number(page[1])
        : 1;

    if (currentPage === 1 && page?.length) {
        if (page?.[0] === 'page') {
            permanentRedirect(`/${slug}`);
        }
        else {
            notFound();
        }
    }

    const data = await getPage({
        slug,
        page: currentPage,
        filters: parsedSearchParams.filters,
        sort: parsedSearchParams.sort,
        price: parsedSearchParams.price,
    });

    const settingsData = await getSettingsSSR();

    console.log(settingsData);

    if (!data) {
        notFound();
    }

    if (data.type === 'page' && data.entity.is_home_page) {
        permanentRedirect('/');
    }

    const isTaxonomyPage =
        data.type === 'category' || data.type === 'filter_page';

    if (isTaxonomyPage && currentPage > data.pagination.total_pages) {
        notFound();
    }

    switch (data.type) {
        case 'collection':
        case 'promotion':
        case 'category':
        case 'filter_page':
            const initialPriceObject = {
                min: parsedSearchParams.price?.min ?? data.filters.price.min,
                max: parsedSearchParams.price?.max ?? data.filters.price.max,
            }
            const filters_entity_id: number = data.type === 'filter_page' ? data.category.id : data.entity.id;
            const filter_type: string = data.type === 'filter_page' ? 'category' : data.type;
            const urlForRest: string = buildTaxonomyProductsUrl(filter_type, filters_entity_id);

            return <TaxonomyProductsTemplate
                entity={data.entity}
                urlForRest={urlForRest}
                initialProducts={data.products ?? []}
                initialPagination={data.pagination}
                initialFilters={data.filters}
                initialSort={parsedSearchParams.sort}
                initialPrice={initialPriceObject}
                slug={slug}
                initialPage={currentPage}
            />;
        case 'product':
            const productAdvantagesFromSettings = searchSettingByKey('product_advantages', settingsData);
            const DeliveryAndReturnFromSettings = searchSettingByKey('delivery_and_return', settingsData);
            const SizeGuideFromSettings = searchSettingByKey('size_guide', settingsData);
            const enableShopAvailability = searchSettingByKey('enable_shop_availability', settingsData) ?? false;

            return <ProductDetailTemplate
                prev_next={data.prev_next}
                product={data.entity}
                breadcrumbs={data.breadcrumbs}
                reviews={data.reviews}
                advantages={productAdvantagesFromSettings ? productAdvantagesFromSettings as (LayoutBaseObject & AdvantagesLayoutObject)[] : undefined}
                size_guide={SizeGuideFromSettings ? SizeGuideFromSettings as string : null}
                delivery_and_return={DeliveryAndReturnFromSettings ? DeliveryAndReturnFromSettings as string : null}
                enableShopAvailability={enableShopAvailability as boolean}
            />;
        case 'shop':
            return (
                <ShopSingleTemplate
                    shop={data.entity}
                />
            )
        case 'page':
            return <PageTemplate
                page={data.entity}
            />;

        default:
            notFound();
    }
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug, page } = await params;
    const currentPage = page?.length === 2 && page?.[0] === 'page'
        ? Number(page[1])
        : 1;
    const seoData = await getPageSeo(slug);
    const baseUrl = await getBaseUrl();

    if (!seoData?.seo) {
        return {};
    }

    const seo = seoData.seo;
    const media = seoData.media;

    const isFirstPage = currentPage <= 1;

    const title = isFirstPage
        ? seo.title
        : `${seo.title} - Сторінка ${currentPage}`;

    const description = isFirstPage
        ? seo.description ?? ''
        : `${seo.description ?? ''} - Сторінка ${currentPage}`;

    return {
        title,
        description,
        robots: {
            index: seo.robots.index,
            follow: seo.robots.follow,
        },
        alternates: {
            canonical: isFirstPage
                ? `${baseUrl}/${slug}`
                : `${baseUrl}/${slug}/page/${currentPage}`,
        },
        openGraph: {
            title,
            description,
            images: media ? [media.url] : [],
            type: 'website',
        },
    };
}

export default Page;