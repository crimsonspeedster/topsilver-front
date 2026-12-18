"use client";

import FilterTab from "@src/commonsections/FilterTab";
import {ProductCardObject, TaxonomiesCollectionObject} from "@interfaces/entities/product";
import {PaginationObject} from "@interfaces/common";
import PaginationComponent from "@src/components/PaginationComponent";
import {PriceObject, TaxonomyFiltersObject, TaxonomyObject} from "@interfaces/entities/taxonomy";
import LoadMoreButton from "@src/commonsections/LoadMoreButton";
import {useTaxonomyProducts} from "@hooks/useTaxonomyProducts";
import PageBanner from "@src/commonsections/PageBanner";
import ContentEntityBlocks from "@src/components/Pages/ContentEntityBlocks";


export type TaxonomyProductsTemplateProps = {
    slug: string,
    urlForRest: string,
    entity?: TaxonomyObject,
    initialCategories?: TaxonomiesCollectionObject[],
    initialCollections?: TaxonomiesCollectionObject[],
    initialProducts: ProductCardObject[],
    initialPagination: PaginationObject,
    initialFilters: TaxonomyFiltersObject,
    initialPrice: PriceObject,
    initialPage: number,
    initialSort: string,
};

const TaxonomyProductsTemplate = (props: TaxonomyProductsTemplateProps) => {
    const taxonomy = useTaxonomyProducts(props);

    return (
        <>
            {
                props.entity &&
                <PageBanner
                    overhead={props.entity.overhead}
                    title={props.entity.title}
                    description={props.entity.description}
                    media={props.entity.banner}
                />
            }

            {
                props.entity && props.entity.content &&
                <ContentEntityBlocks
                    content={props.entity.content}
                />
            }

            <FilterTab
                products={taxonomy.products}
                filters={taxonomy.filters}
                price={taxonomy.price}
                onFilterChange={taxonomy.handleFilterChange}
                onTaxonomyChange={taxonomy.handleTaxonomyChange}
                sortItems={taxonomy.sortItems}
                sortCurrent={taxonomy.sorting}
                setSorting={taxonomy.handleSortChange}
                categories={props.initialCategories}
                collections={props.initialCollections}
                onPriceChange={taxonomy.handlePriceFilter}
            />

            <LoadMoreButton
                hasMore={taxonomy.hasMore}
                isLoading={taxonomy.loading}
                onLoadMore={taxonomy.handleLoadMore}
            />

            <PaginationComponent
                pagination={taxonomy.pagination}
                slug={props.slug}
                current_page={props.initialPage}
            />

            {
                props.entity?.seo_block &&
                <ContentEntityBlocks
                    content={props.entity.seo_block.content}
                />
            }
        </>
    );
};

export default TaxonomyProductsTemplate;