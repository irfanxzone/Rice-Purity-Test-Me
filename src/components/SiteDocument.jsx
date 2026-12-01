import { SITE_URL } from "@/lib/seo";
import { Poppins } from "next/font/google";
import "@/app/globals.css";
import Script from "next/script";

const poppins = Poppins({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700", "800"],
    variable: "--font-poppins",
    display: "swap",
});

export const metadata = {
    metadataBase: new URL(SITE_URL),
    title: { default: "RicePurityTestMe", template: "%s · RicePurityTestMe" },
    icons: {
        icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
        shortcut: [{ url: "/favicon.svg", type: "image/svg+xml" }],
        apple: [{ url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" }],
    },
};

export const viewport = {
    themeColor: "#FEFBE9",
    width: "device-width",
    initialScale: 1,
};

export default function SiteDocument({ children, lang = "en" }) {
    return (
        <html lang={lang} className={poppins.variable}>
            <head>
                <meta name="publisuites-verify-code" content="aHR0cHM6Ly9yaWNlcHVyaXR5dGVzdG1lLmNvbQ==" />
                <meta name="verify-getalink" content="verify-getalink-13210" />
                <meta name="spr-verification" content="e318516b37a9e11" />
                <meta name="msvalidate.01" content="39FB4E51B7F793D53D0D30CD346CB13F" />
                <Script id="microsoft-clarity" strategy="lazyOnload">
                    {`(function(c,l,a,r,i,t,y){
                        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                    })(window, document, "clarity", "script", "z8epdl4373");`}
                </Script>
                <meta name="google-site-verification" content="jFv4AUzgLzT_F6biCRTUz2vVSyRhfSoP5T5b87jRqLw" />
                <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2310430198181820" crossOrigin="anonymous" />
                <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
            </head>
            <body>
                {children}
            </body>
        </html>
    );
}
