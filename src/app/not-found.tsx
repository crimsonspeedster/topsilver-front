import {getTranslations} from "next-intl/server";
// import Link from "next/link";
import {Metadata} from "next";
// import Image from "next/image";
// import LogoNotFound from "@assets/images/logo/logo_not_found.svg";
// import BgPC from "@assets/images/not-found/bg_pc.webp";
// import BgLaptop from "@assets/images/not-found/laptop.webp";
// import BgMob from "@assets/images/not-found/mob.webp";


export const metadata: Metadata = {
    title: 'Ой! Сторінку не знайдено',
    description: 'Але ми маємо дещо дуже гарне для тебе',
};

export default async function NotFound() {
    console.log('NOT FOUND PAGE');

    const tCommon = await getTranslations('Common');

    return (
        <section>
            <h1>404</h1>
        </section>

        // <section className="not-found">
        //     <div className="not-found__bg">
        //         <picture>
        //             <source
        //                 media="(min-width: 769px)"
        //                 srcSet={BgPC.src}
        //                 width={BgPC.width}
        //                 height={BgPC.height}
        //             />
        //
        //             <source
        //                 media="(min-width: 576px)"
        //                 srcSet={BgLaptop.src}
        //                 width={BgLaptop.width}
        //                 height={BgLaptop.height}
        //             />
        //
        //             <img
        //                 src={BgMob.src}
        //                 alt="background"
        //                 className=""
        //                 width={BgMob.width}
        //                 height={BgMob.height}
        //             />
        //         </picture>
        //     </div>
        //
        //     <div className="container">
        //         <div className="not-found__container">
        //             <Link
        //                 href="/"
        //                 className="not-found__logo"
        //             >
        //                 <Image
        //                     src={LogoNotFound}
        //                     alt="logo"
        //                     width={224}
        //                     height={70}
        //                 />
        //             </Link>
        //
        //             <h1 className="not-found__title">404</h1>
        //
        //             <div className="not-found__description">
        //                 <p>{tCommon('not_found')}</p>
        //
        //                 <p>{tCommon('not_found_subtext')}</p>
        //             </div>
        //
        //             <Link
        //                 className="not-found__button btn btn-primary"
        //                 href="/"
        //             >{tCommon('catalog')}</Link>
        //         </div>
        //     </div>
        // </section>
    );
}