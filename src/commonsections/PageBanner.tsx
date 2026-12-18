"use client";

import React from "react";
import {MediaObject} from "@interfaces/common";
import FallbackImage from '@assets/images/fallback.png';


const HeaderTag = (
    {
        tag,
        title,
    }
    :
    {
        tag: string,
        title: string,
    }
) => {
    switch (tag) {
        case 'h1':
            return (<h1 className="page-banner__title">{title}</h1>);
        case 'h3':
            return (<h3 className="page-banner__title">{title}</h3>);
        case 'h4':
            return (<h4 className="page-banner__title">{title}</h4>);
        case 'h5':
            return (<h5 className="page-banner__title">{title}</h5>);
        case 'h6':
            return (<h6 className="page-banner__title">{title}</h6>);
        default:
            return (<h2 className="page-banner__title">{title}</h2>);
    }
}

const PageBanner = ({
    title,
    description,
    overhead,
    media,
    header_tag="h2"
} : {
    title: string,
    overhead?: string|null,
    description?: string|null,
    media?: MediaObject|null,
    header_tag?: string,
}) => {
    return (
        <div
            style={{
                backgroundImage: `url(${media ? media.url : FallbackImage.src})`,
            }}
            className="page-banner"
        >
            {/*<div className="position-absolute top-0 start-0 right-0 bottom-0 bg-dark w-100 opacity-50"></div>*/}

            <div className="container">
                <div className="page-banner__heading position-relative">
                    {
                        overhead &&
                        <p className="page-banner__overhead">{overhead}</p>
                    }

                    <HeaderTag
                        tag={header_tag}
                        title={title}
                    />

                    {
                        description &&
                        <div
                            className="page-banner__description"
                            dangerouslySetInnerHTML={{__html: description}}
                        />
                    }
                </div>
            </div>
        </div>
    )
}
export default PageBanner;