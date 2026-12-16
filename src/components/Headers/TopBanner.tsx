"use client";

import {useEffect, useState} from 'react';
import {useTranslations} from "next-intl";
import Cookies from 'js-cookie';


type Props = {
    description: string;
}

const TopBanner = (
    {
        description,
    }: Props
) => {
    const tCommon = useTranslations('Common');
    const [isShowing, setIsShowing] = useState<boolean>(false);

    useEffect(() => {
        if (!Cookies.get('banner_closed')) {
            setIsShowing(true);
        }
    }, []);

    const handleClose = () => {
        setIsShowing(false);

        Cookies.set('banner_closed', '1', {
            expires: 1,
        });
    }

    if (!isShowing) {
        return null;
    }

    return (
        <div className="t_header fs-12">
            <div className="px-10">
                <div className="d-flex gap-1">
                    <div
                        className="col text-center text-white"
                        dangerouslySetInnerHTML={{
                            __html: description
                        }}
                    />

                    <div className="col-auto">
                        <button
                            className="h_banner_close py-0 btn text-white"
                            onClick={handleClose}
                        >
                            <span>{tCommon('close')}</span>

                            <svg
                                width={20}
                                height={20}
                            >
                                <path
                                    fill="currentColor"
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M12.0602 13.4814L17.0349 18.4561C17.2245 18.6392 17.4784 18.7405 17.7419 18.7382C18.0054 18.7359 18.2574 18.6302 18.4438 18.4439C18.6301 18.2575 18.7358 18.0055 18.7381 17.7419C18.7404 17.4784 18.6391 17.2246 18.456 17.035L13.4813 12.0603L18.456 7.08554C18.6391 6.89599 18.7404 6.64212 18.7381 6.37861C18.7358 6.1151 18.6301 5.86303 18.4438 5.67669C18.2574 5.49035 18.0054 5.38465 17.7419 5.38236C17.4784 5.38007 17.2245 5.48137 17.0349 5.66444L12.0602 10.6392L7.08546 5.66444C6.89506 5.4859 6.64266 5.38843 6.38168 5.39267C6.12069 5.39691 5.87159 5.50252 5.68709 5.68715C5.50258 5.87179 5.39715 6.12096 5.3931 6.38195C5.38904 6.64294 5.48669 6.89527 5.66537 7.08554L10.6391 12.0603L5.66436 17.035C5.56837 17.1277 5.49181 17.2386 5.43914 17.3612C5.38647 17.4839 5.35874 17.6157 5.35758 17.7492C5.35642 17.8826 5.38185 18.015 5.43238 18.1385C5.48292 18.262 5.55754 18.3742 5.65191 18.4686C5.74627 18.5629 5.85848 18.6376 5.982 18.6881C6.10551 18.7386 6.23785 18.7641 6.3713 18.7629C6.50474 18.7617 6.63662 18.734 6.75924 18.6813C6.88185 18.6287 6.99275 18.5521 7.08546 18.4561L12.0602 13.4814Z"
                                />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TopBanner;
