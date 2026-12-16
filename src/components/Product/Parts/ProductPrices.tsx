import {ProductObject} from "@interfaces/entities/product";
import {useTranslations} from "next-intl";

type Props = Pick<
    ProductObject,
    | 'price_formatted'
    | 'price_on_sale_formatted'
    | 'discount_percent'
>;

const ProductPrices = (
    {
        price_formatted,
        price_on_sale_formatted,
        discount_percent,
    }: Props,
) => {
    const tOrderDetails = useTranslations('OrderDetails');

    if (price_on_sale_formatted && discount_percent) {
        return (
            <div>
                <div className="fs-16 me-2 d-flex w-max flex-wrap gap-1 align-items-center">
                    <span className="text-danger fs-20">{price_on_sale_formatted}</span>

                    <del className="text-muted">{price_formatted}</del>&nbsp;
                </div>

                <div className="text-danger">
                    {tOrderDetails('discount')} {discount_percent}%
                </div>
            </div>
        );
    }

    return (
        <div className="fs-16 me-1">
            <del className="text-decoration-none">{price_formatted}</del>
        </div>
    );
}

export default ProductPrices;