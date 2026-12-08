'use client';

import React, {useEffect, useState} from "react";
import {AxiosResponse} from "axios";
import {useFormikContext} from "formik";
import {useTranslations} from "next-intl";
import {PaginationObject} from "@interfaces/common";
import {UkrPoshtaCityObject, UkrPoshtaOfficeObject, UkrPoshtaRegionObject} from "@interfaces/entities/ukr_poshta";
import {CheckoutFormValues} from "@interfaces/layouts/checkoutForm";
import {SelectOption} from "@interfaces/layouts/formField";
import {AsyncPaginateField} from "@src/components/Form/AsyncPaginateField";
import SelectField from "@src/components/Form/SelectField";
import axiosClient from "@lib/axiosClient";

type Collection<T> = T[] | { [key: string]: T[] | PaginationObject | undefined; pagination?: PaginationObject };

const getItems = <T,>(collection: Collection<T>, key: string): T[] => {
    if (Array.isArray(collection)) return collection;
    const items = collection[key];
    return Array.isArray(items) ? items : [];
};

const getPagination = <T,>(collection: Collection<T>): PaginationObject | undefined =>
    Array.isArray(collection) ? undefined : collection.pagination;

const UkrPoshtaWarehouse = () => {
    const tCheckout = useTranslations('Checkout');
    const {values, setFieldValue} = useFormikContext<CheckoutFormValues>();
    const selectedRegion = values.ukr_poshta_region;
    const selectedCity = values.ukr_poshta_city;
    const [regions, setRegions] = useState<SelectOption[]>([]);

    useEffect(() => {
        axiosClient.get('/ukr-poshta/regions')
            .then((res: AxiosResponse<{data: Collection<UkrPoshtaRegionObject>}>) => {
                setRegions(getItems(res.data.data, 'regions').map((region) => ({
                    label: region.name,
                    value: region.ref,
                })));
            })
            .catch(() => setRegions([]));
    }, []);

    useEffect(() => {
        setFieldValue('ukr_poshta_city', null);
        setFieldValue('ukr_poshta_office', null);
    }, [selectedRegion, setFieldValue]);

    useEffect(() => {
        setFieldValue('ukr_poshta_office', null);
    }, [selectedCity, setFieldValue]);

    return (
        <>
            <h3 className="mb-3">{tCheckout('enter_delivery_address')}</h3>

            <SelectField
                name="ukr_poshta_region"
                label={tCheckout('select_area')}
                options={regions}
                required
            />

            <AsyncPaginateField<CheckoutFormValues>
                name="ukr_poshta_city"
                label={tCheckout('select_locality')}
                required
                cacheUniqs={[selectedRegion]}
                isDisabled={!selectedRegion}
                loadOptions={async (search, _loadedOptions, additional) => {
                    const page = additional?.page ?? 1;
                    if (!selectedRegion) return {options: [], hasMore: false, additional: {page: 1}};

                    const res: AxiosResponse<{data: Collection<UkrPoshtaCityObject>}> = await axiosClient.get(
                        `/ukr-poshta/regions/${selectedRegion}/cities`, {params: {search, page}}
                    );
                    const cities = getItems(res.data.data, 'cities');
                    const pagination = getPagination(res.data.data);
                    return {
                        options: cities.map((city): SelectOption => ({label: city.name, value: city.ref})),
                        hasMore: pagination?.has_more_pages ?? false,
                        additional: {page: page + 1},
                    };
                }}
            />

            <AsyncPaginateField<CheckoutFormValues>
                name="ukr_poshta_office"
                label={tCheckout('select_warehouse')}
                required
                cacheUniqs={[selectedRegion, selectedCity]}
                isDisabled={!selectedRegion || !selectedCity}
                loadOptions={async (search, _loadedOptions, additional) => {
                    const page = additional?.page ?? 1;
                    if (!selectedRegion || !selectedCity) return {options: [], hasMore: false, additional: {page: 1}};

                    const res: AxiosResponse<{data: Collection<UkrPoshtaOfficeObject>}> = await axiosClient.get(
                        `/ukr-poshta/regions/${selectedRegion}/cities/${selectedCity.value}/offices`,
                        {params: {search, page}}
                    );
                    const offices = getItems(res.data.data, 'offices');
                    const pagination = getPagination(res.data.data);
                    return {
                        options: offices.map((office): SelectOption => ({
                            label: `${office.name} (${office.postcode}) — ${office.address}`,
                            value: office.ref,
                            data: {ukr_poshta_office_address: office.address, ukr_poshta_office_postcode: office.postcode},
                        })),
                        hasMore: pagination?.has_more_pages ?? false,
                        additional: {page: page + 1},
                    };
                }}
            />
        </>
    );
};

export default UkrPoshtaWarehouse;
