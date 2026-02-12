import Link from 'next/link';

export default async function Home() {
  const data = await (await fetch("https://dummyjson.com/products")).json();
  const produtos = data.products;

  return (
    <div className="container-fluid pb-5" style={{ backgroundColor: '#fbe3d6', minHeight: '100vh', paddingTop: '120px' }}>
      <div className="container">
        
        <div className="row mb-5 text-center">
          <div className="col-12">
            <h2 className="display-5 fw-bold text-dark">Nossos Produtos</h2>
            <div style={{ width: '60px', height: '4px', backgroundColor: '#E18534' }} className="mx-auto my-3"></div>
            <p className="lead text-muted">Explore nossa linha de produtos logísticos</p>
          </div>
        </div>

        <div className="row g-4">
          {produtos.map((produto) => {
            return (
              <div key={produto.id} className="col-12 col-md-6 col-lg-4 col-xl-3">
                <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                  <div className="position-relative" style={{ height: '220px' }}>
                    <img 
                      src={produto.images[0]} 
                      className="card-img-top w-100 h-100"
                      style={{ objectFit: 'cover' }}
                      alt={produto.title} 
                    />
                  </div>

                  <div className="card-body d-flex flex-column p-4">
                    <h5 className="card-title fw-bold text-dark mb-2 text-truncate" title={produto.title}>
                      {produto.title}
                    </h5>
                    
                    <p className="card-text text-muted small flex-grow-1">
                      {produto.description.substring(0, 70)}...
                    </p>

                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <span className="h5 fw-bold text-dark mb-0">
                            ${produto.price.toFixed(2)}
                        </span>
                        <span className="badge bg-light text-dark border">
                            ★ {produto.rating}
                        </span>
                    </div>

                    <Link 
                      href={`/produtos/${produto.id}`} 
                      className="btn text-white w-100 rounded-pill"
                      style={{ backgroundColor: '#E18534', fontWeight: '500' }}
                    >
                      Ver Detalhes
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}