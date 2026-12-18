import {useTranslations} from "next-intl";
import Link from "next/link";
import {Accordion} from "react-bootstrap";
import {ProductObject} from "@interfaces/entities/product";
import {boolean} from "yup";

type Props = Pick<
    ProductObject,
    | 'collections'
    | 'promotions'
    | 'categories'
    | 'sku'
    | 'stock_status'
    | 'shops'
> & {
    enableShopAvailability?: boolean,
};

const ProductInfo = (
    {
        stock_status,
        collections,
        promotions,
        categories,
        sku,
        shops,
        enableShopAvailability,
    }: Props
) => {
    const t = useTranslations('Product');
    const tShops = useTranslations('Shops');

    return (
        <div className="mt-3">
            <p className="text-muted mb-1">
                <span className="text-body">{t('sku')}:</span> {sku}
            </p>

            {
                categories && categories.length > 0 &&
                <p className="text-muted mb-1">
                    <span className="text-body">{t('categories')}: </span>
                    {
                        categories.map((category, index) => (
                            <Link
                                key={category.id}
                                href={`/${category.slug}`}
                                className="main_link text-muted"
                            >
                                {category.title}
                                {
                                    index < categories.length - 1 ?
                                        ', '
                                        :
                                        null
                                }
                            </Link>
                        ))
                    }
                </p>
            }

            {
                collections && collections.length > 0 &&
                <p className="text-muted mb-1">
                    <span className="text-body">{t('collections')}: </span>
                    {
                        collections.map((collection, index) => (
                            <Link
                                key={collection.id}
                                href={`/${collection.slug}`}
                                className="main_link text-muted"
                            >
                                {collection.title}
                                {
                                    index < collections.length - 1 ?
                                        ', '
                                        :
                                        null
                                }
                            </Link>
                        ))
                    }
                </p>
            }

            {
                promotions && promotions.length > 0 &&
                <p className="text-muted mb-1">
                    <span className="text-body">{t('promotions')}: </span>
                    {
                        promotions.map((promotion, index) => (
                            <Link
                                key={promotion.id}
                                href={`/${promotion.slug}`}
                                className="main_link text-muted"
                            >
                                {promotion.title}
                                {
                                    index < promotions.length - 1 ?
                                        ', '
                                        :
                                        null
                                }
                            </Link>
                        ))
                    }
                </p>
            }

            {enableShopAvailability && stock_status === 'in_stock' && shops && shops.length > 0 && (
                <div className="mt-3">
                    <h6>{t('shop_availability')}:</h6>

                    <Accordion>
                        {shops.map((cityGroup) => (
                            <Accordion.Item eventKey={String(cityGroup.city.id)} key={cityGroup.city.id}>
                                <Accordion.Header>{cityGroup.city.name}</Accordion.Header>

                                <Accordion.Body>
                                    <ul className="list-unstyled mb-0">
                                        {cityGroup.shops.map((shop, index) => (
                                            <li
                                                key={shop.id}
                                                className={index === cityGroup.shops.length - 1 ? '' : 'mb-3'}
                                            >
                                                <div className="fw-semibold">{shop.title}</div>

                                                <div className="text-muted">
                                                    {tShops('time_working')}: {tShops('mon_sun')} <span dangerouslySetInnerHTML={{__html: shop.time_working}} />
                                                </div>

                                                <div className="text-muted">{tShops('address')}: {shop.address}</div>

                                                <div className="text-muted">
                                                    {tShops('phone')}: <a href={`tel:${shop.phone}`}>{shop.phone}</a>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </Accordion.Body>
                            </Accordion.Item>
                        ))}
                    </Accordion>
                </div>
            )}
        </div>
    );
}

export default ProductInfo;
