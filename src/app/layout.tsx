import "@assets/scss/bootstrap.scss";
import "@assets/scss/app.scss";
import "@assets/icons/font-icon.css";
import {NextIntlClientProvider} from "next-intl";
import {LayoutProps} from "@interfaces/common/layouts";
import {Metadata} from "next";
import ProductPopups from "@src/components/Product/ProductPopups";
import ButtonUp from "@src/components/Footer/ButtonUp";
import {ToastContainer} from "react-toastify";
import {getMenusSSR} from "@lib/getMenus.server";
import LayoutHeader4 from "@src/components/Headers/LayoutHeader4";
import LogoPlaceholder from '@assets/images/svg/kalles.svg';
import FooterLingeries from "@src/components/FooterLingeries";
import {getSettingsSSR} from "@lib/getSettings.server";
import {searchSettingByKey} from "@src/helpers";
import {SocialLinkItemLayoutObject} from "@interfaces/entities/blocks/social-link-item";
import {ContactItemLinkLayoutObject, ContactItemTextLayoutObject} from "@interfaces/entities/blocks/contact-item";
import AuthProvider from "@src/providers/AuthProvider";
import CartProvider from "@src/providers/CartProvider";
import WishlistProvider from "@src/providers/WishlistProvider";


export function generateViewport(): Record<string, string | number> {
    return {
        width: "device-width",
        initialScale: 1,
        userScalable: "no",
    };
}

export const metadata: Metadata = {
    title: {
        default: "TopSilver",
        template: "%s | TopSilver",
    },
    description: "Магазин TopSilver",
    icons: {
        icon: '/favicon.ico',
    }
};

export default async function Layout({children}: LayoutProps) {
    // const menus = await getMenusSSR();
    const settingsData = await getSettingsSSR();

    // console.log('menus ', menus, settingsData);

    // const footerMenuFirst = menus.find(item => item.location.name === 'footer_first');
    // const footerMenuSecond = menus.find(item => item.location.name === 'footer_second');
    // const footerMenuThird = menus.find(item => item.location.name === 'footer_third');
    // const headerMenu = menus.find(item => item.location.name === 'header');
    // const mobileMenu = menus.find(item => item.location.name === 'mobile');

    const logoFromSettings = searchSettingByKey('logo', settingsData);
    // const topBannerFromSettings = searchSettingByKey('top_banner_text', settingsData);
    // const subscribeDescriptionFromSettings = searchSettingByKey('subscribe_text', settingsData);
    // const socialLinksFromSettings = searchSettingByKey('social_links', settingsData);
    // const footerDescriptionFromSettings = searchSettingByKey('footer_description', settingsData);
    // const contactsFromSettings = searchSettingByKey('contacts', settingsData);
    // const freeShippingFromSettings = searchSettingByKey('free_shipping', settingsData);

    console.log('logo from settings -> ', logoFromSettings);

    const topBannerFromSettings='';
    const headerMenu = null;
    const mobileMenu = null;
    const socialLinksFromSettings = null;
    const freeShippingFromSettings = null;

    return (
        <html lang="uk">
            <body>
                <NextIntlClientProvider>
                    {/*<AuthProvider>*/}
                    {/*    <CartProvider>*/}
                    {/*        <WishlistProvider>*/}
                                <LayoutHeader4
                                    logo={logoFromSettings ?? LogoPlaceholder}
                                    topBanner={topBannerFromSettings ? topBannerFromSettings as string : undefined}
                                    headerMenu={headerMenu}
                                    mobileMenu={mobileMenu ?? headerMenu}
                                    socialLinks={socialLinksFromSettings ? socialLinksFromSettings as SocialLinkItemLayoutObject[] : undefined}
                                    free_shipping={freeShippingFromSettings ? freeShippingFromSettings as number : null}
                                />

                                <main>
                                    {children}
                                </main>

                                {/*<ProductPopups />*/}

                                {/*<FooterLingeries*/}
                                {/*    contacts={contactsFromSettings as (ContactItemTextLayoutObject | ContactItemLinkLayoutObject)[]}*/}
                                {/*    logo={logoFromSettings ?? LogoPlaceholder}*/}
                                {/*    description={footerDescriptionFromSettings as string}*/}
                                {/*    footerMenuFirst={footerMenuFirst}*/}
                                {/*    footerMenuSecond={footerMenuSecond}*/}
                                {/*    footerMenuThird={footerMenuThird}*/}
                                {/*    subscribeDescription={subscribeDescriptionFromSettings ? subscribeDescriptionFromSettings as string : undefined}*/}
                                {/*/>*/}

                                {/*<ButtonUp />*/}

                                {/*<ToastContainer*/}
                                {/*    autoClose={3000}*/}
                                {/*    hideProgressBar={false}*/}
                                {/*    newestOnTop={true}*/}
                                {/*    closeOnClick={true}*/}
                                {/*    pauseOnHover={true}*/}
                                {/*    position="top-right"*/}
                                {/*/>*/}

                                {/*<div*/}
                                {/*    className="backdrop-shadow d-none"*/}
                                {/*/>*/}
                            {/*</WishlistProvider>*/}
                    {/*    </CartProvider>*/}
                    {/*</AuthProvider>*/}
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
