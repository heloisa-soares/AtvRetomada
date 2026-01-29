import Image from "next/image";
import styles from "./page.module.css";
import Link from 'next/link';

export default async function Home() {
    const data = await (await fetch("https://dummyjson.com/products")).json()
    const produtos = data.products;
  console.log(produtos)

  return (
    <>
    <div className="pai">

      <div className="d-flex gap-5 flex-wrap align-items-center justify-content-center">
        {produtos.map((produto, index) => {
          return (
            <div key={produto.id} className="card" style={{ width: "18rem" }}>
              <img src={produto.images} className="card-img-top" alt="..." />
              <div className="card-body">
                <h5 className="card-title">
                  {produto.title}
                </h5>
                <p className="card-text">

                </p>
                <Link href="#" className="btn btn-primary">
                  Ver mais
                </Link>
              </div>
            </div>
          )
        })}
      </div>
      </div>

</>
  );
}
