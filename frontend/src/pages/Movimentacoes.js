import React, { useState, useEffect } from 'react';

const API_BASE = 'https://diver-funny-peacock.abasthan.app';

export default function Movimentacoes({ usuarioLogado, aoAtualizarDados }) {
  const [produtos, setProdutos] = useState([]);
  const [historico, setHistorico] = useState([]);
  const [mensagem, setMensagem] = useState({ tipo: '', texto: '' });

  const [form, setForm] = useState({
    produto_id: '',
    tipo: 'ENTRADA',
    quantidade: '',
    motivo: ''
  });

  const carregarDados = async () => {
    try {
      const [respProd, respMov] = await Promise.all([
        fetch(`${API_BASE}/produtos`),
        fetch(`${API_BASE}/movimentacoes`)
      ]);
      const dadosProd = await respProd.json();
      const dadosMov = await respMov.json();
      setProdutos(dadosProd);
      setHistorico(dadosMov);
    } catch (err) {
      setMensagem({ tipo: 'error', texto: 'Erro ao carregar dados de movimentação.' });
    }
  };

  useEffect(() => {
    carregarDados();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensagem({ tipo: '', texto: '' });

    if (!form.produto_id || !form.quantidade || Number(form.quantidade) <= 0 || !form.motivo.trim()) {
      setMensagem({ tipo: 'error', texto: 'Preencha todos os campos corretamente.' });
      return;
    }

    try {
      const resp = await fetch(`${API_BASE}/movimentacoes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          produto_id: Number(form.produto_id),
          quantidade: Number(form.quantidade),
          usuario: usuarioLogado?.nome || 'Administrador NexusLog'
        })
      });
      const dados = await resp.json();

      if (!resp.ok) {
        setMensagem({ tipo: 'error', texto: dados.erro || 'Erro ao registrar movimentação.' });
        return;
      }

      setMensagem({ tipo: 'success', texto: dados.mensagem });
      setForm({ produto_id: '', tipo: 'ENTRADA', quantidade: '', motivo: '' });
      carregarDados();
      if (aoAtualizarDados) aoAtualizarDados();
    } catch (err) {
      setMensagem({ tipo: 'error', texto: 'Falha de comunicação com o servidor.' });
    }
  };

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <h2>Registrar Movimentação de Estoque (Entrada / Saída)</h2>
        </div>

        {mensagem.texto && (
          <div className={`alert ${mensagem.tipo === 'success' ? 'alert-success' : 'alert-error'}`}>
            {mensagem.texto}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Produto *</label>
              <select
                value={form.produto_id}
                onChange={(e) => setForm({ ...form, produto_id: e.target.value })}
              >
                <option value="">Selecione o produto...</option>
                {produtos.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.nome} (Saldo atual: {p.quantidade} un.)
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Tipo de Operação *</label>
              <select
                value={form.tipo}
                onChange={(e) => setForm({ ...form, tipo: e.target.value })}
              >
                <option value="ENTRADA">➕ Entrada (Compra / Reposição)</option>
                <option value="SAIDA">➖ Saída (Venda / Baixa / Consumo)</option>
              </select>
            </div>

            <div className="form-group">
              <label>Quantidade *</label>
              <input
                type="number"
                min="1"
                value={form.quantidade}
                onChange={(e) => setForm({ ...form, quantidade: e.target.value })}
                placeholder="Ex: 10"
              />
            </div>

            <div className="form-group">
              <label>Motivo / Documento (NF, Pedido, etc.) *</label>
              <input
                type="text"
                value={form.motivo}
                onChange={(e) => setForm({ ...form, motivo: e.target.value })}
                placeholder="Ex: Compra NF-4510 ou Venda Balcão #89"
              />
            </div>
          </div>

          <div className="btn-group">
            <button type="submit" className="btn btn-primary">
              Confirmar Movimentação
            </button>
          </div>
        </form>
      </div>

      <div className="card">
        <div className="card-header">
          <h2>Log de Auditoria e Histórico ({historico.length})</h2>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Data / Hora</th>
                <th>Produto</th>
                <th>Operação</th>
                <th>Qtd.</th>
                <th>Motivo / Documento</th>
                <th>Responsável</th>
              </tr>
            </thead>
            <tbody>
              {historico.length === 0 ? (
                <tr>
                  <td colSpan="6">Nenhuma movimentação registrada até o momento.</td>
                </tr>
              ) : (
                historico.map((m) => (
                  <tr key={m.id}>
                    <td><small>{m.data_hora}</small></td>
                    <td>
                      <strong>{m.produto_nome}</strong>
                      <br />
                      <small>Cód: {m.codigo_barras}</small>
                    </td>
                    <td>
                      <span className={`badge ${m.tipo === 'ENTRADA' ? 'badge-ok' : 'badge-low'}`}>
                        {m.tipo === 'ENTRADA' ? 'ENTRADA' : 'SAÍDA'}
                      </span>
                    </td>
                    <td><strong>{m.tipo === 'ENTRADA' ? `+${m.quantidade}` : `-${m.quantidade}`} un.</strong></td>
                    <td>{m.motivo}</td>
                    <td>{m.usuario}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}