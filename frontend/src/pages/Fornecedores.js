import React, { useState, useEffect } from 'react';

const API_URL = 'https://diver-funny-peacock.abasthan.app/fornecedores';

export default function Fornecedores({ aoAtualizarDados }) {
  const [fornecedores, setFornecedores] = useState([]);
  const [busca, setBusca] = useState('');
  const [editandoId, setEditandoId] = useState(null);
  const [mensagem, setMensagem] = useState({ tipo: '', texto: '' });
  const [errosCampos, setErrosCampos] = useState({});

  const [form, setForm] = useState({
    nome: '',
    cnpj: '',
    endereco: '',
    telefone: '',
    email: '',
    contato_principal: ''
  });

  const carregarFornecedores = async () => {
    try {
      const resp = await fetch(API_URL);
      const dados = await resp.json();
      setFornecedores(dados);
    } catch (err) {
      setMensagem({ tipo: 'error', texto: 'Erro ao conectar com o servidor backend.' });
    }
  };

  useEffect(() => {
    carregarFornecedores();
  }, []);

  // Máscara automática para CNPJ (00.000.000/0000-00)
  const formatarCNPJ = (valor) => {
    return valor
      .replace(/\D/g, '')
      .slice(0, 14)
      .replace(/^(\d{2})(\d)/, '$1.$2')
      .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
      .replace(/\.(\d{3})(\d)/, '.$1/$2')
      .replace(/(\d{4})(\d)/, '$1-$2');
  };

  // Máscara automática para Telefone ((00) 0000-0000 ou (00) 00000-0000)
  const formatarTelefone = (valor) => {
    const nums = valor.replace(/\D/g, '').slice(0, 11);
    if (nums.length <= 10) {
      return nums.replace(/^(\d{2})(\d)/, '($1) $2').replace(/(\d{4})(\d)/, '$1-$2');
    }
    return nums.replace(/^(\d{2})(\d)/, '($1) $2').replace(/(\d{5})(\d)/, '$1-$2');
  };

  const handleChange = (e) => {
    let { name, value } = e.target;
    if (name === 'cnpj') value = formatarCNPJ(value);
    if (name === 'telefone') value = formatarTelefone(value);
    setForm({ ...form, [name]: value });
  };

  // Validação dos campos obrigatórios (3º cenário da Fase 1)
  const validarFormulario = () => {
    const novosErros = {};
    if (!form.nome.trim()) novosErros.nome = 'O nome da empresa é obrigatório.';
    if (form.cnpj.replace(/\D/g, '').length !== 14) novosErros.cnpj = 'Informe um CNPJ válido com 14 dígitos.';
    if (!form.endereco.trim()) novosErros.endereco = 'O endereço completo é obrigatório.';
    if (form.telefone.replace(/\D/g, '').length < 10) novosErros.telefone = 'Informe um telefone válido com DDD.';
    if (!form.email.includes('@') || !form.email.includes('.')) novosErros.email = 'Informe um e-mail válido.';
    if (!form.contato_principal.trim()) novosErros.contato_principal = 'O nome do contato principal é obrigatório.';

    setErrosCampos(novosErros);
    return Object.keys(novosErros).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensagem({ tipo: '', texto: '' });

    if (!validarFormulario()) return;

    const metodo = editandoId ? 'PUT' : 'POST';
    const url = editandoId ? `${API_URL}/${editandoId}` : API_URL;

    try {
      const resp = await fetch(url, {
        method: metodo,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const dados = await resp.json();

      if (!resp.ok) {
        setMensagem({ tipo: 'error', texto: dados.erro || 'Erro ao salvar fornecedor.' });
        return;
      }

      setMensagem({ tipo: 'success', texto: dados.mensagem });
      limparFormulario();
      carregarFornecedores();
      if (aoAtualizarDados) aoAtualizarDados();
    } catch (err) {
      setMensagem({ tipo: 'error', texto: 'Falha de comunicação com o servidor.' });
    }
  };

  const iniciarEdicao = (f) => {
    setEditandoId(f.id);
    setForm({
      nome: f.nome,
      cnpj: f.cnpj,
      endereco: f.endereco,
      telefone: f.telefone,
      email: f.email,
      contato_principal: f.contato_principal
    });
    setErrosCampos({});
    setMensagem({ tipo: '', texto: '' });
  };

  const excluirFornecedor = async (id) => {
    if (!window.confirm('Deseja realmente excluir este fornecedor?')) return;
    try {
      const resp = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      const dados = await resp.json();
      if (resp.ok) {
        setMensagem({ tipo: 'success', texto: dados.mensagem });
        carregarFornecedores();
        if (aoAtualizarDados) aoAtualizarDados();
      }
    } catch (err) {
      setMensagem({ tipo: 'error', texto: 'Erro ao excluir fornecedor.' });
    }
  };

  const limparFormulario = () => {
    setEditandoId(null);
    setForm({ nome: '', cnpj: '', endereco: '', telefone: '', email: '', contato_principal: '' });
    setErrosCampos({});
  };

  const fornecedoresFiltrados = fornecedores.filter(
    (f) =>
      f.nome.toLowerCase().includes(busca.toLowerCase()) ||
      f.cnpj.includes(busca) ||
      f.contato_principal.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <h2>{editandoId ? 'Editar Fornecedor' : 'Cadastro de Fornecedor'}</h2>
          {editandoId && (
            <button type="button" className="btn btn-secondary" onClick={limparFormulario}>
              Cancelar Edição
            </button>
          )}
        </div>

        {mensagem.texto && (
          <div className={`alert ${mensagem.tipo === 'success' ? 'alert-success' : 'alert-error'}`}>
            {mensagem.texto}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Nome da Empresa *</label>
              <input
                type="text"
                name="nome"
                value={form.nome}
                onChange={handleChange}
                placeholder="Insira o nome da empresa"
              />
              {errosCampos.nome && <span className="field-error">{errosCampos.nome}</span>}
            </div>

            <div className="form-group">
              <label>CNPJ *</label>
              <input
                type="text"
                name="cnpj"
                value={form.cnpj}
                onChange={handleChange}
                placeholder="00.000.000/0000-00"
              />
              {errosCampos.cnpj && <span className="field-error">{errosCampos.cnpj}</span>}
            </div>

            <div className="form-group">
              <label>Telefone *</label>
              <input
                type="text"
                name="telefone"
                value={form.telefone}
                onChange={handleChange}
                placeholder="(00) 0000-0000"
              />
              {errosCampos.telefone && <span className="field-error">{errosCampos.telefone}</span>}
            </div>

            <div className="form-group">
              <label>E-mail *</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="exemplo@fornecedor.com"
              />
              {errosCampos.email && <span className="field-error">{errosCampos.email}</span>}
            </div>

            <div className="form-group">
              <label>Contato Principal *</label>
              <input
                type="text"
                name="contato_principal"
                value={form.contato_principal}
                onChange={handleChange}
                placeholder="Nome do contato principal"
              />
              {errosCampos.contato_principal && (
                <span className="field-error">{errosCampos.contato_principal}</span>
              )}
            </div>

            <div className="form-group full-width">
              <label>Endereço *</label>
              <textarea
                name="endereco"
                rows="2"
                value={form.endereco}
                onChange={handleChange}
                placeholder="Insira o endereço completo da empresa"
              />
              {errosCampos.endereco && <span className="field-error">{errosCampos.endereco}</span>}
            </div>
          </div>

          <div className="btn-group">
            <button type="submit" className="btn btn-primary">
              {editandoId ? 'Salvar Alterações' : 'Cadastrar'}
            </button>
          </div>
        </form>
      </div>

      <div className="card">
        <div className="card-header">
          <h2>Fornecedores Cadastrados ({fornecedoresFiltrados.length})</h2>
        </div>

        <div className="search-bar">
          <input
            type="text"
            placeholder="Buscar por nome da empresa, CNPJ ou contato..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Empresa</th>
                <th>CNPJ</th>
                <th>Telefone</th>
                <th>E-mail</th>
                <th>Contato</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {fornecedoresFiltrados.length === 0 ? (
                <tr>
                  <td colSpan="6">Nenhum fornecedor encontrado.</td>
                </tr>
              ) : (
                fornecedoresFiltrados.map((f) => (
                  <tr key={f.id}>
                    <td><strong>{f.nome}</strong><br /><small>{f.endereco}</small></td>
                    <td>{f.cnpj}</td>
                    <td>{f.telefone}</td>
                    <td>{f.email}</td>
                    <td>{f.contato_principal}</td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <button className="btn btn-warning" onClick={() => iniciarEdicao(f)}>
                          Editar
                        </button>
                        <button className="btn btn-danger" onClick={() => excluirFornecedor(f.id)}>
                          Excluir
                        </button>
                      </div>
                    </td>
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