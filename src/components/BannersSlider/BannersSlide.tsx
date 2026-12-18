import {BannersSliderItemObject} from "@interfaces/entities/blocks/banners-slider";
import Image from "next/image";
import BannersButton from "@src/components/BannersSlider/BannersButton";


type Props = {
    item: BannersSliderItemObject;
};

const BannersSlide = (
    {
        item
    }: Props
) => {
    const TitleTag = item.title_tag ?? 'h2';

    return (
        <div className="position-relative banners__slide d-flex align-items-center">
            <picture>
                {
                    item.image_mob &&
                    <source
                        media="(max-width: 767px)"
                        srcSet={item.image_mob}
                        width="768"
                        height="900"
                    />
                }

                {
                    item.image_laptop &&
                    <source
                        media="(max-width: 1023px)"
                        srcSet={item.image_laptop}
                        width="1026"
                        height="600"
                    />
                }

                <Image
                    src={item.image_pc}
                    alt={item.title ?? 'banner'}
                    width={1920}
                    height={700}
                    className="object-fit-contain object-center w-100 top-0 left-0 h-100 z-1"
                />
            </picture>

            {
                item.button && item.button.length > 0 &&

                <BannersButton
                    button={item.button[0].attributes}
                />
            }

            {
                item.title &&

                <div className="container position-relative z-1">
                    <div
                        className={`row ${item.position === 'center' ? 'justify-content-center' : ''}`}
                    >
                        <div className="col-lg-8">
                            <div
                                className={`content ${item.text_color === 'white' ? 'text-white' : ''} ${item.position === 'center' ? 'text-center' : ''}`}
                            >
                                {
                                    item.overhead &&
                                    <p className="fw-medium fs-18 mb-2">{item.overhead}</p>
                                }

                                <TitleTag
                                    className="fs-50 fw-semibold mb-4"
                                >
                                    {item.title}
                                </TitleTag>
                            </div>
                        </div>
                    </div>
                </div>
            }
        </div>
    );
}

export default BannersSlide;