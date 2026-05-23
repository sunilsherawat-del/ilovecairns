export async function generateMetadata({ params }) {
  const { business_url } = await params;

  const res = await fetch(
    `https://api.ilovenorthernterritory.com.au/api/front/business/${business_url}`
  );

  const data = await res.json();

  return {
    title: data.data?.business_meta_title || "Business Page",
    description: data.data?.business_meta_description || "Business details page",
  };
}
export default function BusinessLayout({ children }) {
  return (
    <>
      {children}
    </>
  );
}