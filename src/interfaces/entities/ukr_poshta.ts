export type UkrPoshtaCityObject = {
    id: number;
    ref: string;
    region_ref: string;
    name: string;
    name_en: string;
    type: string;
    short_type: string;
    koatuu: string;
    katottg: string;
};

export type UkrPoshtaOfficeObject = {
    id: number;
    ref: string;
    city_ref: string;
    postcode: string;
    techindex: string;
    name: string;
    full_name: string;
    type: string;
    address: string;
    phone: string;
    longitude: string;
    latitude: string;
};

export type UkrPoshtaRegionObject = {
    id: number;
    ref: string;
    name: string;
    name_en: string;
    koatuu: string;
    katottg: string;
};

