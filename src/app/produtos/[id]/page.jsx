"use client"

import { useParams } from "next/navigation"
import { useEffect, useState } from "react"

export default function produtoDetail() {
    const { id } = useParams()
    const [produto, setProduto] = useState([])

    useEffect(() => {
        fetch(`https://dummyjson.com/products/${id}`)
            .then(response => response.json())
            .then(data => setProduto(data))
    }, [id])

    return (<>
        <div className="card text-center">
            <div className="card-header">
                <h1 className="card-title">{produto.title}</h1>
            </div>
            <div className="card-body">
                <img style={{ width: "500px" }} src={produto.poster} className="img-fluid" alt="..." />
                <p className="card-text"></p>
            </div>
            <div className="card-footer text-body-secondary">
                2 days ago
            </div>
        </div>

        <div className="card text-center">
            <div className="card-header">
                <h1 className="card-title">{produto.title}</h1>
            </div>
            <div className="card-body">
                <img style={{ width: "500px" }} src={produto.poster} className="img-fluid" alt="..." />
                <p className="card-text"></p>
            </div>
            <div className="card-footer text-body-secondary">
                2 days ago
            </div>
        </div>

        <div className="card text-center">
            <div className="card-header">
                <h1 className="card-title">
                    {produto.title}
                </h1>
            </div>
            <div className="card-body">

                <p className="card-text" />
            </div>
            <div className="card-footer text-body-secondary">2 days ago</div>
        </div>

    </>)
}