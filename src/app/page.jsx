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

<div className="container-fluid p-0">
    <div className="row g-0" style={{ minHeight: '600px' }}>
      
      <div className="col-lg-6 d-flex align-items-center justify-content-center p-5">
        <div style={{ maxWidth: '600px' }}>
          <h1 className="fw-bold mb-3" style={{ color: '#4A3228', fontSize: '3rem' }}>
            Logística internacional <br /> sem complicação
          </h1>
          <p className="fs-5 mb-4" style={{ color: '#8B7368' }}>
            Importação, transporte e entrega com agilidade e segurança.
          </p>
          
          <div className="d-flex gap-3">
            <button className="btn px-4 py-2 text-white fw-bold rounded-pill" 
                    style={{ backgroundColor: '#D97324', border: 'none' }}>
              Rastrear encomenda
            </button>
            <button className="btn px-4 py-2 fw-bold rounded-pill" 
                    style={{ border: '1px solid #D97324', color: '#D97324' }}>
              Falar com um especialista
            </button>
          </div>
        </div>
      </div>

      <div className="col-lg-6 position-relative d-none d-lg-block" style={{ minHeight: '600px' }}>
        <Image
          src="/imagens/aviao.png"
          alt="Banner Logística"
          fill
          style={{ 
            objectFit: 'contain', 
            objectPosition: 'bottom right' 
          }}
          priority
        />
      </div>

    </div>
  </div>

<section className="py-5" >
  <div className="container text-center mb-5">
    <h2 className="fw-bold" style={{ color: '#4A3228' }}>Como Funciona</h2>
    <p style={{ color: '#8B7368' }}>Simples e eficiente: Veja como trabalhamos.</p>
  </div>

  <div className="container">

    <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
      
    
      <div className="col">
        <div className="h-100 p-4 border-0 shadow-sm rounded-4 bg-white text-start d-flex flex-column align-items-center">
          <h3 className="w-100 fw-bold fs-4" style={{ color: '#4A3228' }}>1. Coleta</h3>
          <div className="my-4" style={{ position: 'relative', width: '150px', height: '120px' }}>
            <Image src="/imagens/caixa.png" alt="Coleta" fill style={{ objectFit: 'contain' }} />
          </div>
          <p className="small text-muted text-center">Buscamos sua encomenda no fornecedor com agilidade.</p>
        </div>
      </div>

     
      <div className="col">
        <div className="h-100 p-4 border-0 shadow-sm rounded-4 bg-white text-start d-flex flex-column align-items-center">
          <h3 className="w-100 fw-bold fs-4" style={{ color: '#4A3228' }}>2. Transporte internacional</h3>
          <div className="my-4" style={{ position: 'relative', width: '150px', height: '120px' }}>
            <Image src="/imagens/iconaviao.png" alt="Transporte" fill style={{ objectFit: 'contain' }} />
          </div>
          <p className="small text-muted text-center">Levamos sua carga para o destino com segurança e rapidez.</p>
        </div>
      </div>

  
      <div className="col">
        <div className="h-100 p-4 border-0 shadow-sm rounded-4 bg-white text-start d-flex flex-column align-items-center">
          <h3 className="w-100 fw-bold fs-4" style={{ color: '#4A3228' }}>3. Desembaraço</h3>
          <div className="my-4" style={{ position: 'relative', width: '150px', height: '120px' }}>
            <Image src="/imagens/check.png" alt="Desembaraço" fill style={{ objectFit: 'contain' }} />
          </div>
          <p className="small text-muted text-center">Cuidamos da burocracia aduaneira e liberação da sua encomenda.</p>
        </div>
      </div>

   
      <div className="col">
        <div className="h-100 p-4 border-0 shadow-sm rounded-4 bg-white text-start d-flex flex-column align-items-center">
          <h3 className="w-100 fw-bold fs-4" style={{ color: '#4A3228' }}>4. Entrega final</h3>
          <div className="my-4" style={{ position: 'relative', width: '150px', height: '120px' }}>
            <Image src="/imagens/onibus.png" alt="Entrega" fill style={{ objectFit: 'contain' }} />
          </div>
          <p className="small text-muted text-center">Transportamos até o destino final dentro do prazo.</p>
        </div>
      </div>

    </div>
  </div>
</section>

<section className="py-5" >
  <div className="container">
  
    <div className="text-center mb-4">
      <p style={{ color: '#8B7368', fontSize: '1.1rem' }}>
        Conectando empresas e entregando futuros de maneira confiável.
      </p>
    </div>

    
    <div className="bg-white rounded-4 shadow-sm p-4 mx-auto" style={{ maxWidth: '1000px' }}>
      <div className="row align-items-center justify-content-center g-5">
        
        {/* Marca 1: Amazon */}
        <div className="col-6 col-md-3 text-center">
          <Image 
            src="/imagens/amazon.png" 
            alt="Amazon" 
            width={120} 
            height={40} 
            style={{ objectFit: 'contain' }}
            className="brand-logo"
          />
        </div>

        {/* Marca 2: FedEx */}
        <div className="col-6 col-md-3 text-center">
          <Image 
            src="/imagens/fedex.png" 
            alt="FedEx" 
            width={100} 
            height={40} 
            style={{ objectFit: 'contain' }}
            className="brand-logo"
          />
        </div>

        {/* Marca 3: DHL */}
        <div className="col-6 col-md-3 text-center">
          <Image 
            src="/imagens/dhl.png" 
            alt="DHL" 
            width={110} 
            height={30} 
            style={{ objectFit: 'contain' }}
            className="brand-logo"
          />
        </div>

        {/* Marca 4: Outra marca... */}
        <div className="col-6 col-md-3 text-center">
          <Image 
            src="/imagens/hermes.png" 
            alt="UPS" 
            width={60} 
            height={40} 
            style={{ objectFit: 'contain' }}
            className="brand-logo"
          />
        </div>

      </div>
    </div>
  </div>
</section>
      </div>

</>
  );
}
