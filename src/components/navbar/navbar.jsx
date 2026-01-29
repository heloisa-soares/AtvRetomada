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
        <nav className="navbar navbar-dark bg-brown fixed-top"> 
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
                <button className="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasNavbar" aria-controls="offcanvasNavbar">
                    <span className="navbar-toggler-icon"></span>
                </button>
                
             
                <div className="offcanvas offcanvas-end offcanvas-brown" tabIndex="-1" id="offcanvasNavbar">
                    <div className="offcanvas-header">
                        <h5 className="offcanvas-title" id="offcanvasNavbarLabel">Menu</h5>
                        <button type="button" className="btn-close btn-close-white" data-bs-dismiss="offcanvas"></button>
                    </div>
                    <div className="offcanvas-body">
                        <ul className="navbar-nav justify-content-end flex-grow-1 pe-3">
                            <li className="nav-item">
                                <Link className="nav-link active" href="/">Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" href="#">Link</Link>
                            </li>
                            <li className="nav-item dropdown">
                                <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                                    Dropdown
                                </a>
                                <ul className="dropdown-menu dropdown-menu-dark bg-brown"> 
                                    <li><a className="dropdown-item" href="#">Action</a></li>
                                    <li><hr className="dropdown-divider" /></li>
                                    <li><a className="dropdown-item" href="#">Something else</a></li>
                                </ul>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </nav>
    );
}