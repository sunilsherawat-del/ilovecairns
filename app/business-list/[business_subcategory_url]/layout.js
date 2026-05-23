export async function generateMetadata({ params }) {
  const { business_subcategory_url } = await params;

  const res = await fetch(
    `https://api.ilovenorthernterritory.com.au/api/front/subcategory-detail/${business_subcategory_url}`
  );

  const data = await res.json();

  return {
    title: data.data?.business_subcategory_meta_title || "Business Category Page",
    description: data.data?.business_subcategory_meta_description || "Business Category page",
  };
}

export default function RootLayout({ children }) {

    return (
        <html lang="en">
            <body>
                {children}
            </body>
        </html>
    );
}
