import SearchBrowser from "../components/SearchBrowser";

export const metadata = {
  title: "Search",
  description: "Search and filter products in the Shopzy demo store.",
};

export default function SearchPage() {
  return (
    <section className="section container">
      <div className="page-heading">
        <span className="eyebrow">Explore the catalog</span>
        <h1>Search products</h1>
      </div>
      <SearchBrowser />
    </section>
  );
}
