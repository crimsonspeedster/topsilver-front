'use client';

import ButtonWithPopup from "@src/components/Product/Parts/ButtonWithPopup";
import ProductInfo from "@src/components/Product/Parts/ProductInfo";
import {useTranslations} from "next-intl";
import ProductTopHeader from "@src/components/Product/Parts/ProductTopHeader";
import ProductPurchase from "@src/components/Product/Forms/ProductPurchase";
import {ProductTopInfoProps} from "@interfaces/layouts/product";
import React, {useState} from "react";
import NotifyMe from "@src/components/Product/NotifyMe";
import {toast} from "react-toastify";
import WishListButton from "@src/components/Product/Parts/WishListButton";


const ProductTopInfo = (
    props: ProductTopInfoProps
) => {
    const tProduct = useTranslations('Product');

    const [formatedPrice, setFormatedPrice] = useState<string>(props.price_formatted);
    const [formatedOnSalePrice, setFormatedOnSalePrice] = useState<string|null>(props.price_on_sale_formatted);
    const [discountPercentage, setDiscountPercentage] = useState<number|null>(props.discount_percent);

    const priceHandle = (price: string, price_on_sale: string|null, discount_percent: number|null) => {
        setFormatedPrice(price);
        setFormatedOnSalePrice(price_on_sale);
        setDiscountPercentage(discount_percent);
    }

    const handleHintClick = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            toast.success(tProduct('link_copied'));
        } catch (e) {
            console.log(e);
        }
    };

    return (
        <>
            <ProductTopHeader
                title={props.title}
                price_formatted={formatedPrice}
                price_on_sale_formatted={formatedOnSalePrice}
                discount_percent={discountPercentage}
                short_description={props.short_description}
                stock_status={props.stock_status}
                stock={props.stock}
            />

            {
                props.stock_status === 'in_stock' ?
                    <>
                        <ProductPurchase
                            id={props.id}
                            manage_stock={props.manage_stock}
                            stock={props.stock}
                            type={props.type}
                            stock_status={props.stock_status}
                            variants={props.variants}
                            variant_attributes={props.variant_attributes}
                            priceHandle={priceHandle}
                            price_formatted={props.price_formatted}
                            price_on_sale_formatted={props.price_on_sale_formatted}
                            discount_percent={props.discount_percent}
                            showBuyInOnClick={true}
                        />

                        <div className="d-flex flex-column flex-sm-row align-items-sm-center gap-1 mt-2">
                            <button
                                onClick={handleHintClick}
                                className="btn text-uppercase btn-secondary d-flex gap-1 justify-content-center align-items-center"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 512 512"
                                    width="18"
                                    height="18"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="20"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <polyline points="36 229.999 36 476 476 476 476 229.999" />
                                    <rect x="10" y="148.003" width="492" height="80" />
                                    <path d="M217.994 147.347c-5.216-7.933-8.361-17.018-8.361-25.746 0-23.148 16.616-36.012 46.367-36.012s46.367 12.864 46.367 36.012c0 8.728-3.145 17.813-8.361 25.746" />
                                    <path d="M213.176 103.339C149.538 48.596 49.707-9.503 37.572 90.279c-3.607 29.663 4.837 47.088 20.126 57.068" />
                                    <path d="M210.288 143.628c-15.181-9.689-55.208-30.534-91.378-39.842" />
                                    <path d="M298.755 103.399c63.635-54.76 163.534-112.938 175.673-13.12 3.607 29.663-4.837 47.088-20.126 57.068" />
                                    <path d="M301.711 143.628c15.181-9.689 55.208-30.534 91.378-39.842" />
                                    <line x1="201" y1="155.284" x2="201" y2="223.003" />
                                    <line x1="310.999" y1="155.284" x2="310.999" y2="223.003" />
                                    <line x1="221" y1="471.001" x2="221" y2="233.003" />
                                    <line x1="290.999" y1="471.001" x2="290.999" y2="233.003" />
                                </svg>

                                {tProduct('hint_to_a_loved_one')}
                            </button>

                            <WishListButton
                                id={props.id}
                                parentClasses="product_wishlist square-40 bg-transparent text-center leading-40"
                            />
                        </div>
                    </>
                    :
                    <NotifyMe
                        product_id={props.id}
                    />
            }

            {
                (props.size_guide || props.delivery_and_return) &&
                <div className="mt-4 d-flex gap-3 text-nowrap flex-wrap row-gap-1">
                    {
                        props.size_guide &&
                        <ButtonWithPopup
                            title={tProduct('size_guid')}
                            content={props.size_guide}
                        />
                    }

                    {
                        props.delivery_and_return &&
                        <ButtonWithPopup
                            title={tProduct('delivery_and_return')}
                            content={props.delivery_and_return}
                        />
                    }
                </div>
            }

            <ProductInfo
                collections={props.collections}
                categories={props.categories}
                promotions={props.promotions}
                sku={props.sku}
                shops={props.shops}
                stock_status={props.stock_status}
            />
        </>
    );
}

export default ProductTopInfo;
