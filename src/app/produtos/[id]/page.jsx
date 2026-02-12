"use client"

import { useParams } from "next/navigation"
import { useEffect, useState } from "react"

export default function ProdutoDetail() {
    const { id } = useParams()
    const [produto, setProduto] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (!id) return;
        
        fetch(`https://dummyjson.com/products/${id}`)
            .then(response => response.json())
            .then(data => {
                setProduto(data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Erro ao buscar produto:", error);
                setLoading(false);
            });
    }, [id])

    if (loading) {
        return (

            <div className="container-fluid d-flex justify-content-center align-items-center" style={{ minHeight: '100vh', backgroundColor: '#fbe3d6' }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Carregando...</span>
                </div>
            </div>
        )
    }

    if (!produto) {
        return <div className="container text-center py-5">Produto não encontrado.</div>
    }

    return (
   
        <div className="container-fluid pb-5" style={{ backgroundColor: '#fbe3d6', minHeight: '100vh', paddingTop: '100px' }}>
            <div className="container">
                
                <div className="row g-5 align-items-center">
       
                    <div className="col-md-6">
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                            <img 
                                src={produto.images[0]} 
                                className="img-fluid" 
                                alt={produto.title}
                                style={{ width: '100%', height: '400px', objectFit: 'contain', backgroundColor: 'white' }} 
                            />
                        </div>
                    </div>

                    <div className="col-md-6">
                        <div className="p-4 bg-white rounded-4 shadow-sm h-100">
                            <span className="badge bg-primary mb-2">{produto.category}</span>
                            <h1 className="display-5 fw-bold text-dark mb-3">{produto.title}</h1>
                            
                            <div className="d-flex align-items-center gap-3 mb-4">
                                <span className="h2 fw-bold text-success mb-0">
                                    ${produto.price.toFixed(2)}
                                </span>
                                <span className="text-warning h5 mb-0">
                                    ★ {produto.rating}
                                </span>
                            </div>

                            <p className="lead text-muted mb-4">{produto.description}</p>
                            
                            <div className="mb-4">
                                <strong>Estoque:</strong> {produto.stock} unidades
                            </div>

                            <button 
                                className="btn text-white btn-lg w-100 rounded-pill"
                                style={{ backgroundColor: '#E18534', fontWeight: '500' }}
                            >
                                Adicionar ao Carrinho
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}