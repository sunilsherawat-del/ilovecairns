export async function generateMetadata({ params }) {
  const { blog_url } = await params;

  const res = await fetch(
    `https://api.ilovenorthernterritory.com.au/api/front/blog/${blog_url}`
  );

  const data = await res.json();

  return {
    title: data.data?.meta_title || "Blog Page",
    description: data.data?.meta_description || "Business details page",
  };
}
export default function RootLayout({ children }) {
 
    return (
    <>
      {children}
    </>
  );
}
