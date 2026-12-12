import {ProductObject} from "@interfaces/entities/product";
import ProductPrices from "@src/components/Product/Parts/ProductPrices";


type Props = Pick<
    ProductObject,
    | 'title'
    | 'price_formatted'
    | 'price_on_sale_formatted'
    | 'discount_percent'
    | 'short_description'
    | 'stock_status'
    | 'stock'
>;

const ProductTopHeader = (
    {
        stock_status,
        stock,
        title,
        price_formatted,
        price_on_sale_formatted,
        discount_percent,
        short_description,
    }: Props,
) => {
    return (
        <>
            <h1 className="mb-3">{title}</h1>

            {
                stock_status === 'in_stock' &&
                <ProductPrices
                    price_formatted={price_formatted}
                    price_on_sale_formatted={price_on_sale_formatted}
                    discount_percent={discount_percent}
                />
            }

            {
                short_description &&
                <p className="text-muted mt-2">{short_description}</p>
            }
        </>
    );
}

export default ProductTopHeader;