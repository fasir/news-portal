import "./globals.css";

export const metadata = {
  title: "Qatar Chronicle | Premier Qatar News Portal",
  description: "Stay informed with Qatar Chronicle—your elite digital destination for local Qatar news, world events, local classifieds, opinion blogs, live weather, and streaming Qatari radio stations.",
  keywords: "Qatar news, Doha news, Qatar classifieds, Doha weather, Qatar radio stations, Qatar blogs",
  author: "Qatar Chronicle Media Group",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        <div className="layout-container">
          {children}
        </div>
      </body>
    </html>
  );
}
