import {ProductObject} from "@interfaces/entities/product";
import ProductPrices from "@src/components/Product/Parts/ProductPrices";
import WishListButton from "@src/components/Product/Parts/WishListButton";
import React from "react";


type Props = Pick<
    ProductObject,
    | 'title'
    | 'price_formatted'
    | 'price_on_sale_formatted'
    | 'discount_percent'
    | 'short_description'
    | 'stock_status'
    | 'stock'
    | 'id'
>;

const ProductTopHeader = (
    {
        stock_status,
        title,
        price_formatted,
        price_on_sale_formatted,
        discount_percent,
        short_description,
        id,
    }: Props,
) => {
    return (
        <>
            <h1 className="mb-3">{title}</h1>

            <div className="d-flex gap-2">
                {
                    stock_status === 'in_stock' &&
                    <ProductPrices
                        price_formatted={price_formatted}
                        price_on_sale_formatted={price_on_sale_formatted}
                        discount_percent={discount_percent}
                    />
                }

                <WishListButton
                    id={id}
                    parentClasses="product_wishlist square-40 bg-transparent text-center leading-40"
                />
            </div>

            {
                short_description &&
                <p className="text-muted mt-2">{short_description}</p>
            }
        </>
    );
}

export default ProductTopHeader;