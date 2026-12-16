import {ProductObject} from "@interfaces/entities/product";

export type ProductTopProps = Pick<
    ProductObject,
    | 'id'
    | 'title'
    | 'gallery'
    | 'videos'
    | 'media'
    | 'price_formatted'
    | 'price_on_sale_formatted'
    | 'discount_percent'
    | 'short_description'
    | 'variant_attributes'
    | 'promotions'
    | 'variants'
    | 'type'
    | 'collections'
    | 'categories'
    | 'manage_stock'
    | 'stock'
    | 'stock_status'
    | 'sku'
    | 'bundles'
    | 'shops'
>  & {
    size_guide: string|null,
    delivery_and_return: string|null,
    enableShopAvailability?: boolean,
};

export type ProductTopInfoProps = Pick<
    ProductObject,
    | 'id'
    | 'title'
    | 'price_formatted'
    | 'price_on_sale_formatted'
    | 'discount_percent'
    | 'short_description'
    | 'variant_attributes'
    | 'variants'
    | 'type'
    | 'collections'
    | 'promotions'
    | 'sku'
    | 'categories'
    | 'manage_stock'
    | 'stock_status'
    | 'stock'
    | 'shops'
> & {
    size_guide: string|null,
    delivery_and_return: string|null,
    enableShopAvailability?: boolean,
};

export type ProductPurchaseProps = Pick<
    ProductObject,
    | 'id'
    | 'manage_stock'
    | 'stock'
    | 'variant_attributes'
    | 'variants'
    | 'stock_status'
    | 'type'
    | 'price_formatted'
    | 'price_on_sale_formatted'
    | 'discount_percent'
> & {
    priceHandle: (price: string, price_on_sale: string|null, discount_percent: number|null) => void;
    showBuyInOnClick?: boolean;
}
