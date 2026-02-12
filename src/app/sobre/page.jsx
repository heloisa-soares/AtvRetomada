// app/sobre/page.jsx (ou onde preferir)
import Link from 'next/link';

export default function SobrePage() {
    // Estilo para garantir que o conteúdo não fique escondido pela navbar transparente
    const containerStyle = {
        paddingTop: '120px', // Ajuste conforme a altura da sua navbar
        backgroundColor: '#fbe3d6', // Cor de fundo da marca
        minHeight: '100vh',
    };

    return (
        <div style={containerStyle}>
            <div className="container py-5">
                <div className="row justify-content-center">
                    <div className="col-lg-8 text-center">
                        
                        {/* Título da Seção */}
                        <h1 className="display-4 fw-bold text-dark mb-4">Sobre Nós</h1>
                        <div style={{ width: '80px', height: '4px', backgroundColor: '#E18534' }} className="mx-auto mb-5"></div>
                        
                        {/* Texto da Empresa */}
                        <div className="bg-white p-5 rounded-4 shadow-sm text-start">
                            <p className="lead text-dark mb-4">
                                A <strong>ConnectGlobal Logistics</strong> é líder em soluções de logística internacional, dedicada a simplificar o processo de importação e exportação para empresas de todos os tamanhos.
                            </p>
                            
                            <p className="text-muted mb-4">
                                Com anos de experiência no mercado, nossa missão é conectar o seu negócio ao mundo com agilidade, segurança e transparência. Contamos com uma rede global de parceiros estratégicos para garantir que sua carga chegue ao destino final sem complicações.
                            </p>
                            
                            <h5 className="fw-bold text-dark mb-3">Nossos Valores:</h5>
                            <ul className="list-unstyled text-muted mb-4">
                                <li className="mb-2">✅ Agilidade no atendimento</li>
                                <li className="mb-2">✅ Segurança total da carga</li>
                                <li className="mb-2">✅ Soluções personalizadas</li>
                            </ul>
                        </div>
                        
                        {/* Botão de Ação */}
                        <div className="mt-5">
                            <Link href="/produtos" className="btn text-white btn-lg rounded-pill px-4" style={{ backgroundColor: '#E18534', fontWeight: '500' }}>
                                Conheça nossos serviços
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}