'use client';
import React, { useEffect } from 'react';
import './navbar.css';
import Image from 'next/image';
import Link from 'next/link';

export default function NavbarComponent() {
    useEffect(() => {
        require("bootstrap/dist/js/bootstrap.min.js");
    }, []);

    return (
<nav className="navbar navbar-expand-lg fixed-top custom-navbar">
  <div className="container-fluid">
                 <Link className="navbar-brand" href="/">
                    <Image
                        src="/imagens/logoImports.png"
                        alt="Logo"
                        width={180}
                        height={100}
                        priority
                    />
                </Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse " id="navbarNavDropdown">
      <ul className="navbar-nav ">
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="/">Home</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="/produtos">Produtos</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#">Sobre</a>
        </li>
      </ul>
    </div>
  </div>
</nav>
    );
}



