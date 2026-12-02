import React, { useState, useEffect } from 'react';
import './App.css';
import Login from './pages/Login';
import Fornecedores from './pages/Fornecedores';
import Produtos from './pages/Produtos';
import Associacao from './pages/Associacao';
import Movimentacoes from './pages/Movimentacoes';

const API_BASE = 'https://diver-funny-peacock.abasthan.app';

function App() {
  const [usuario, setUsuario] = useState(null);
  const [abaAtiva, setAbaAtiva] = useState('produtos');
  const [produtosLista, setProdutosLista] = useState([]);
  const [resumo, setResumo] = useState({
    totalProdutos: 0,
    totalFornecedores: 0,
    estoqueBaixo: 0,
    volumeTotal: 0
  });

  const carregarResumo = async () => {
    try {
      const [respProd, respForn] = await Promise.all([
        fetch(`${API_BASE}/produtos`),
        fetch(`${API_BASE}/fornecedores`)
      ]);
      const produtos = await respProd.json();
      const fornecedores = await respForn.json();

      const baixo = produtos.filter((p) => Number(p.quantidade) < 5).length;
      const volume = produtos.reduce((acc, p) => acc + Number(p.quantidade || 0), 0);

      setProdutosLista(produtos);
      setResumo({
        totalProdutos: produtos.length,
        totalFornecedores: fornecedores.length,
        estoqueBaixo: baixo,
        volumeTotal: volume
      });
    } catch (err) {
      console.error('Erro ao carregar resumo do dashboard:', err);
    }
  };

  useEffect(() => {
    document.title = 'NexusLog Suprimentos | Gestão de Estoque';
    if (usuario) {
      carregarResumo();
    }
  }, [usuario]);

  // Exportar relatório do estoque em CSV (Excel)
  const exportarCSV = () => {
    if (produtosLista.length === 0) {
      alert('Não há produtos cadastrados para exportar.');
      return;
    }

    const cabecalho = ['ID', 'Nome', 'Codigo de Barras', 'Categoria', 'Quantidade', 'Validade', 'Descricao'];
    const linhas = produtosLista.map((p) => [
      p.id,
      `"${p.nome}"`,
      `"${p.codigo_barras}"`,
      `"${p.categoria}"`,
      p.quantidade,
      p.data_validade || 'N/A',
      `"${p.descricao.replace(/"/g, '""')}"`
    ]);

    const conteudoCSV = [cabecalho.join(';'), ...linhas.map((l) => l.join(';'))].join('\n');
    const blob = new Blob(['\uFEFF' + conteudoCSV], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `relatorio-estoque-nexuslog-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Agrupar estoque por categoria para o gráfico
  const estoquePorCategoria = produtosLista.reduce((acc, prod) => {
    const cat = prod.categoria || 'Outros';
    acc[cat] = (acc[cat] || 0) + Number(prod.quantidade || 0);
    return acc;
  }, {});

  const categoriasEntries = Object.entries(estoquePorCategoria);
  const maxQtdCategoria = Math.max(...categoriasEntries.map(([, qtd]) => qtd), 1);

  if (!usuario) {
    return <Login aoLogar={(dadosUsuario) => setUsuario(dadosUsuario)} />;
  }

  return (
    <div>
      <header className="navbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <svg
            width="44"
            height="44"
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{
              background: 'rgba(255, 255, 255, 0.14)',
              borderRadius: '10px',
              padding: '6px',
              border: '1px solid rgba(255, 255, 255, 0.28)'
            }}
          >
            <path
              d="M24 4L41 13.8V34.2L24 44L7 34.2V13.8L24 4Z"
              stroke="#38BDF8"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M7 13.8L24 23.6L41 13.8"
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M24 23.6V44" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <circle cx="24" cy="23.6" r="3.5" fill="#38BDF8" />
          </svg>

          <div>
            <h1 style={{ margin: 0, fontSize: '1.35rem', letterSpacing: '0.3px' }}>
              NexusLog <span style={{ fontWeight: 400, opacity: 0.9 }}>Suprimentos</span>
            </h1>
            <small style={{ color: '#bae6fd', fontSize: '0.78rem', display: 'block', marginTop: '2px' }}>
              Gestão Inteligente de Estoque &amp; Fornecedores
            </small>
          </div>
        </div>

        <nav className="nav-buttons" style={{ flexWrap: 'wrap' }}>
          <button
            className={`nav-btn ${abaAtiva === 'produtos' ? 'active' : ''}`}
            onClick={() => setAbaAtiva('produtos')}
          >
            Produtos
          </button>
          <button
            className={`nav-btn ${abaAtiva === 'fornecedores' ? 'active' : ''}`}
            onClick={() => setAbaAtiva('fornecedores')}
          >
            Fornecedores
          </button>
          <button
            className={`nav-btn ${abaAtiva === 'associacao' ? 'active' : ''}`}
            onClick={() => setAbaAtiva('associacao')}
          >
            Associação Produto/Fornecedor
          </button>
          <button
            className={`nav-btn ${abaAtiva === 'movimentacoes' ? 'active' : ''}`}
            onClick={() => setAbaAtiva('movimentacoes')}
          >
            Movimentações &amp; Auditoria
          </button>
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.85rem' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontWeight: 600 }}>{usuario.nome}</div>
            <small style={{ color: '#bae6fd' }}>{usuario.cargo}</small>
          </div>
          <button
            onClick={() => setUsuario(null)}
            style={{
              background: '#dc2626',
              color: 'white',
              border: 'none',
              padding: '0.45rem 0.85rem',
              borderRadius: '6px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            Sair
          </button>
        </div>
      </header>

      <main className="container">
        <section className="dashboard-cards">
          <div className="stat-card">
            <span>Produtos Cadastrados</span>
            <h2>{resumo.totalProdutos}</h2>
          </div>
          <div className="stat-card" style={{ borderLeftColor: '#0ea5e9' }}>
            <span>Volume Total em Estoque</span>
            <h2>{resumo.volumeTotal} un.</h2>
          </div>
          <div className="stat-card success">
            <span>Fornecedores Ativos</span>
            <h2>{resumo.totalFornecedores}</h2>
          </div>
          <div className="stat-card warning">
            <span>Alerta Estoque Baixo (&lt; 5)</span>
            <h2>{resumo.estoqueBaixo}</h2>
          </div>
        </section>

        {/* Painel Analítico (Gráfico por Categoria + Exportação CSV) */}
        {categoriasEntries.length > 0 && (
          <section className="card" style={{ padding: '1.25rem 1.75rem' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.75rem',
                marginBottom: '1rem'
              }}
            >
              <h3 style={{ fontSize: '1.05rem', color: '#1e3a8a', margin: 0 }}>
                📊 Distribuição de Unidades por Categoria
              </h3>
              <button
                type="button"
                onClick={exportarCSV}
                style={{
                  background: '#16a34a',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '8px',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                📥 Exportar Inventário (CSV)
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {categoriasEntries.map(([categoria, qtd]) => {
                const largura = Math.round((qtd / maxQtdCategoria) * 100);
                return (
                  <div key={categoria} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ width: '130px', fontSize: '0.88rem', fontWeight: 600, color: '#334155' }}>
                      {categoria}
                    </div>
                    <div
                      style={{
                        flex: 1,
                        backgroundColor: '#e2e8f0',
                        borderRadius: '999px',
                        height: '14px',
                        overflow: 'hidden'
                      }}
                    >
                      <div
                        style={{
                          width: `${largura}%`,
                          background: 'linear-gradient(90deg, #2563eb, #0ea5e9)',
                          height: '100%',
                          borderRadius: '999px',
                          transition: 'width 0.4s ease'
                        }}
                      />
                    </div>
                    <div style={{ width: '65px', textAlign: 'right', fontSize: '0.88rem', fontWeight: 700 }}>
                      {qtd} un.
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {abaAtiva === 'produtos' && <Produtos aoAtualizarDados={carregarResumo} />}
        {abaAtiva === 'fornecedores' && <Fornecedores aoAtualizarDados={carregarResumo} />}
        {abaAtiva === 'associacao' && <Associacao />}
        {abaAtiva === 'movimentacoes' && (
          <Movimentacoes usuarioLogado={usuario} aoAtualizarDados={carregarResumo} />
        )}
      </main>
    </div>
  );
}

export default App;