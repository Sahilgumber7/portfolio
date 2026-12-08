import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import "./shopify.css";

const stores = [
  {
    name: "RentOPC",
    url: "https://rentopc.com/",
    image: "/projects/rentopc.png",
    alt: "RentOPC storefront showing laptop rental and purchase paths",
    description: "Refurbished laptop catalog with purchase and business rental paths.",
  },
  {
    name: "Delhi Run Collective",
    url: "https://delhiruncollective.com/",
    image: "/projects/delhiruncollective.png",
    alt: "Delhi Run Collective storefront showing community events and merchandise",
    description: "Run club events and merchandise in one storefront.",
  },
];

export default function ShopifySection() {
  return <section className="design-shopify" id="shopify-management">
    <div className="b-section-title"><span>02 / STOREFRONT WORK</span><h2>Shopify management</h2></div>
    <div className="design-shopify-grid">{stores.map((store, index) => <article key={store.name}>
      <a href={store.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${store.name}`}><Image src={store.image} alt={store.alt} width={1200} height={900} sizes="(max-width: 700px) 100vw, 50vw"/></a>
      <div><span>0{index + 1} / SHOPIFY MANAGEMENT</span><h3>{store.name}</h3><p>{store.description}</p><a href={store.url} target="_blank" rel="noopener noreferrer">Visit site <ArrowUpRight size={16}/></a></div>
    </article>)}</div>
  </section>;
}
