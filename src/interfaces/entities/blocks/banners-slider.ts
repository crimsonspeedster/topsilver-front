import {LayoutBaseObject} from "@interfaces/entities/page";

export type BannersSliderLayoutObject = {
    layout: 'BannersSlider';
    attributes: BannersSliderObject;
}

export type BannersSliderObject = {
    slides: (
        LayoutBaseObject & {
            layout: 'BannersSliderItem';
            attributes: BannersSliderItemObject;
        }
    )[];
}

export type BannersSliderItemObject = {
    text_color?: 'white' | 'black' | null;
    position?: 'left' | 'center' | null;
    overhead?: string|null;
    title?: string|null;
    title_tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | null;
    image_pc: string;
    image_mob?: string | null;
    image_laptop?: string | null;
    button?: (
        LayoutBaseObject & {
            layout: 'Button';
            attributes: ButtonObject;
        }
    )[];
}

export type ButtonObject = {
    title: string;
    link: string;
    link_type: 'external' | 'internal';
}