import React, { useState, useEffect } from 'react';

const API_BASE = 'https://diver-funny-peacock.abasthan.app';

export default function Associacao() {
  const [produtos, setProdutos] = useState([]);
  const [fornecedores, setFornecedores] = useState([]);
  const [produtoSelecionadoId, setProdutoSelecionadoId] = useState('');
  const [fornecedorSelecionadoId, setFornecedorSelecionadoId] = useState('');
  const [fornecedoresAssociados, setFornecedoresAssociados] = useState([]);
  const [mensagem, setMensagem] = useState({ tipo: '', texto: '' });

  const carregarListasIniciais = async () => {
    try {
      const [respProd, respForn] = await Promise.all([
        fetch(`${API_BASE}/produtos`),
        fetch(`${API_BASE}/fornecedores`)
      ]);
      const dadosProd = await respProd.json();
      const dadosForn = await respForn.json();
      setProdutos(dadosProd);
      setFornecedores(dadosForn);
    } catch (err) {
      setMensagem({ tipo: 'error', texto: 'Erro ao carregar produtos e fornecedores.' });
    }
  };

  useEffect(() => {
    carregarListasIniciais();
  }, []);

  const carregarAssociados = async (prodId) => {
    if (!prodId) {
      setFornecedoresAssociados([]);
      return;
    }
    try {
      const resp = await fetch(`${API_BASE}/produtos/${prodId}/fornecedores`);
      const dados = await resp.json();
      setFornecedoresAssociados(dados);
    } catch (err) {
      setMensagem({ tipo: 'error', texto: 'Erro ao carregar fornecedores associados.' });
    }
  };

  const handleSelecionarProduto = (e) => {
    const id = e.target.value;
    setProdutoSelecionadoId(id);
    setFornecedorSelecionadoId('');
    setMensagem({ tipo: '', texto: '' });
    carregarAssociados(id);
  };

  const handleAssociar = async (e) => {
    e.preventDefault();
    setMensagem({ tipo: '', texto: '' });

    if (!produtoSelecionadoId || !fornecedorSelecionadoId) {
      setMensagem({ tipo: 'error', texto: 'Selecione um produto e um fornecedor para associar.' });
      return;
    }

    try {
      const resp = await fetch(`${API_BASE}/associacoes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          produto_id: Number(produtoSelecionadoId),
          fornecedor_id: Number(fornecedorSelecionadoId)
        })
      });
      const dados = await resp.json();

      if (!resp.ok) {
        setMensagem({ tipo: 'error', texto: dados.erro || 'Erro ao associar fornecedor.' });
        return;
      }

      setMensagem({ tipo: 'success', texto: dados.mensagem });
      setFornecedorSelecionadoId('');
      carregarAssociados(produtoSelecionadoId);
    } catch (err) {
      setMensagem({ tipo: 'error', texto: 'Falha de comunicação com o servidor.' });
    }
  };

  const handleDesassociar = async (fornecedorId) => {
    try {
      const resp = await fetch(`${API_BASE}/associacoes/${produtoSelecionadoId}/${fornecedorId}`, {
        method: 'DELETE'
      });
      const dados = await resp.json();

      if (resp.ok) {
        setMensagem({ tipo: 'success', texto: dados.mensagem });
        carregarAssociados(produtoSelecionadoId);
      } else {
        setMensagem({ tipo: 'error', texto: dados.erro || 'Erro ao desassociar fornecedor.' });
      }
    } catch (err) {
      setMensagem({ tipo: 'error', texto: 'Falha de comunicação com o servidor.' });
    }
  };

  const produtoAtual = produtos.find((p) => String(p.id) === String(produtoSelecionadoId));

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <h2>Associação de Fornecedor a Produto</h2>
        </div>

        {mensagem.texto && (
          <div className={`alert ${mensagem.tipo === 'success' ? 'alert-success' : 'alert-error'}`}>
            {mensagem.texto}
          </div>
        )}

        <div className="form-group" style={{ marginBottom: '1.5rem' }}>
          <label>Selecione o Produto *</label>
          <select value={produtoSelecionadoId} onChange={handleSelecionarProduto}>
            <option value="">Escolha um produto cadastrado...</option>
            {produtos.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nome} (Cód: {p.codigo_barras})
              </option>
            ))}
          </select>
        </div>

        {produtoAtual && (
          <>
            <h3 style={{ marginBottom: '1rem', color: '#334155', fontSize: '1.05rem' }}>
              Detalhes do Produto
            </h3>
            <div className="form-grid" style={{ marginBottom: '1.5rem' }}>
              <div className="form-group">
                <label>Nome do Produto</label>
                <input type="text" value={produtoAtual.nome} readOnly className="readonly-box" />
              </div>

              <div className="form-group">
                <label>Código de Barras</label>
                <input type="text" value={produtoAtual.codigo_barras} readOnly className="readonly-box" />
              </div>

              <div className="form-group full-width">
                <label>Descrição</label>
                <textarea rows="2" value={produtoAtual.descricao} readOnly className="readonly-box" />
              </div>

              {produtoAtual.imagem && (
                <div className="form-group">
                  <label>Imagem do Produto</label>
                  <img src={produtoAtual.imagem} alt={produtoAtual.nome} className="thumb" />
                </div>
              )}
            </div>

            <form onSubmit={handleAssociar} style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1.25rem' }}>
              <h3 style={{ marginBottom: '1rem', color: '#334155', fontSize: '1.05rem' }}>
                Associação de Fornecedor
              </h3>
              <div className="form-grid" style={{ alignItems: 'end' }}>
                <div className="form-group">
                  <label>Seleção de Fornecedor</label>
                  <select
                    value={fornecedorSelecionadoId}
                    onChange={(e) => setFornecedorSelecionadoId(e.target.value)}
                  >
                    <option value="">Selecione um fornecedor</option>
                    {fornecedores.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.nome} - {f.cnpj}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <button type="submit" className="btn btn-primary">
                    Associar Fornecedor
                  </button>
                </div>
              </div>
            </form>
          </>
        )}
      </div>

      {produtoAtual && (
        <div className="card">
          <div className="card-header">
            <h2>Fornecedores Associados ({fornecedoresAssociados.length})</h2>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Nome do Fornecedor</th>
                  <th>CNPJ</th>
                  <th>Contato</th>
                  <th>Ação</th>
                </tr>
              </thead>
              <tbody>
                {fornecedoresAssociados.length === 0 ? (
                  <tr>
                    <td colSpan="4">Nenhum fornecedor associado a este produto.</td>
                  </tr>
                ) : (
                  fornecedoresAssociados.map((f) => (
                    <tr key={f.id}>
                      <td><strong>{f.nome}</strong></td>
                      <td>{f.cnpj}</td>
                      <td>{f.contato_principal} ({f.telefone})</td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-danger"
                          onClick={() => handleDesassociar(f.id)}
                        >
                          Desassociar Fornecedor
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}