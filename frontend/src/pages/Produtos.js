import React, { useState, useEffect } from 'react';

const API_URL = 'https://diver-funny-peacock.abasthan.app/produtos';

const CATEGORIAS_PADRAO = [
  'Eletrônicos',
  'Alimentos',
  'Vestuário',
  'Limpeza',
  'Papelaria',
  'Outro'
];

export default function Produtos({ aoAtualizarDados }) {
  const [produtos, setProdutos] = useState([]);
  const [busca, setBusca] = useState('');
  const [editandoId, setEditandoId] = useState(null);
  const [mensagem, setMensagem] = useState({ tipo: '', texto: '' });
  const [errosCampos, setErrosCampos] = useState({});
  const [categoriaSelecionada, setCategoriaSelecionada] = useState('');
  const [categoriaOutra, setCategoriaOutra] = useState('');

  const [form, setForm] = useState({
    nome: '',
    codigo_barras: '',
    descricao: '',
    quantidade: '',
    data_validade: '',
    imagem: ''
  });

  const carregarProdutos = async () => {
    try {
      const resp = await fetch(API_URL);
      const dados = await resp.json();
      setProdutos(dados);
    } catch (err) {
      setMensagem({ tipo: 'error', texto: 'Erro ao conectar com o servidor backend.' });
    }
  };

  useEffect(() => {
    carregarProdutos();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // Upload de arquivo de imagem convertido para Base64
  const handleImagemUpload = (e) => {
    const arquivo = e.target.files[0];
    if (!arquivo) return;
    const leitor = new FileReader();
    leitor.onloadend = () => {
      setForm({ ...form, imagem: leitor.result });
    };
    leitor.readAsDataURL(arquivo);
  };

  const validarFormulario = () => {
    const novosErros = {};
    const categoriaFinal = categoriaSelecionada === 'Outro' ? categoriaOutra.trim() : categoriaSelecionada;

    if (!form.nome.trim()) novosErros.nome = 'O nome do produto é obrigatório.';
    if (!form.codigo_barras.trim()) novosErros.codigo_barras = 'O código de barras é obrigatório.';
    if (!form.descricao.trim()) novosErros.descricao = 'A descrição do produto é obrigatória.';
    if (!categoriaFinal) novosErros.categoria = 'Selecione ou informe uma categoria.';

    setErrosCampos(novosErros);
    return Object.keys(novosErros).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensagem({ tipo: '', texto: '' });

    if (!validarFormulario()) return;

    const categoriaFinal = categoriaSelecionada === 'Outro' ? categoriaOutra.trim() : categoriaSelecionada;
    const payload = {
      ...form,
      quantidade: Number(form.quantidade) || 0,
      categoria: categoriaFinal
    };

    const metodo = editandoId ? 'PUT' : 'POST';
    const url = editandoId ? `${API_URL}/${editandoId}` : API_URL;

    try {
      const resp = await fetch(url, {
        method: metodo,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const dados = await resp.json();

      if (!resp.ok) {
        setMensagem({ tipo: 'error', texto: dados.erro || 'Erro ao salvar produto.' });
        return;
      }

      setMensagem({ tipo: 'success', texto: dados.mensagem });
      limparFormulario();
      carregarProdutos();
      if (aoAtualizarDados) aoAtualizarDados();
    } catch (err) {
      setMensagem({ tipo: 'error', texto: 'Falha de comunicação com o servidor.' });
    }
  };

  const iniciarEdicao = (p) => {
    setEditandoId(p.id);
    setForm({
      nome: p.nome,
      codigo_barras: p.codigo_barras,
      descricao: p.descricao,
      quantidade: p.quantidade,
      data_validade: p.data_validade || '',
      imagem: p.imagem || ''
    });

    if (CATEGORIAS_PADRAO.includes(p.categoria) && p.categoria !== 'Outro') {
      setCategoriaSelecionada(p.categoria);
      setCategoriaOutra('');
    } else {
      setCategoriaSelecionada('Outro');
      setCategoriaOutra(p.categoria);
    }

    setErrosCampos({});
    setMensagem({ tipo: '', texto: '' });
  };

  const excluirProduto = async (id) => {
    if (!window.confirm('Deseja realmente excluir este produto?')) return;
    try {
      const resp = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      const dados = await resp.json();
      if (resp.ok) {
        setMensagem({ tipo: 'success', texto: dados.mensagem });
        carregarProdutos();
        if (aoAtualizarDados) aoAtualizarDados();
      }
    } catch (err) {
      setMensagem({ tipo: 'error', texto: 'Erro ao excluir produto.' });
    }
  };

  const limparFormulario = () => {
    setEditandoId(null);
    setForm({ nome: '', codigo_barras: '', descricao: '', quantidade: '', data_validade: '', imagem: '' });
    setCategoriaSelecionada('');
    setCategoriaOutra('');
    setErrosCampos({});
  };

  const produtosFiltrados = produtos.filter(
    (p) =>
      p.nome.toLowerCase().includes(busca.toLowerCase()) ||
      p.codigo_barras.includes(busca) ||
      p.categoria.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <h2>{editandoId ? 'Editar Produto' : 'Cadastro de Produto'}</h2>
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
              <label>Nome do Produto *</label>
              <input
                type="text"
                name="nome"
                value={form.nome}
                onChange={handleChange}
                placeholder="Insira o nome do produto"
              />
              {errosCampos.nome && <span className="field-error">{errosCampos.nome}</span>}
            </div>

            <div className="form-group">
              <label>Código de Barras *</label>
              <input
                type="text"
                name="codigo_barras"
                value={form.codigo_barras}
                onChange={handleChange}
                placeholder="Insira o código de barras"
              />
              {errosCampos.codigo_barras && <span className="field-error">{errosCampos.codigo_barras}</span>}
            </div>

            <div className="form-group">
              <label>Quantidade em Estoque</label>
              <input
                type="number"
                name="quantidade"
                min="0"
                value={form.quantidade}
                onChange={handleChange}
                placeholder="Quantidade disponível"
              />
            </div>

            <div className="form-group">
              <label>Categoria *</label>
              <select
                value={categoriaSelecionada}
                onChange={(e) => setCategoriaSelecionada(e.target.value)}
              >
                <option value="">Selecione uma categoria</option>
                {CATEGORIAS_PADRAO.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {categoriaSelecionada === 'Outro' && (
                <input
                  type="text"
                  style={{ marginTop: '0.5rem' }}
                  placeholder="Especifique a categoria"
                  value={categoriaOutra}
                  onChange={(e) => setCategoriaOutra(e.target.value)}
                />
              )}
              {errosCampos.categoria && <span className="field-error">{errosCampos.categoria}</span>}
            </div>

            <div className="form-group">
              <label>Data de Validade (se aplicável)</label>
              <input
                type="date"
                name="data_validade"
                value={form.data_validade}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Imagem do Produto (se aplicável)</label>
              <input type="file" accept="image/*" onChange={handleImagemUpload} />
              {form.imagem && (
                <img src={form.imagem} alt="Pré-visualização" className="thumb" style={{ marginTop: '0.4rem' }} />
              )}
            </div>

            <div className="form-group full-width">
              <label>Descrição *</label>
              <textarea
                name="descricao"
                rows="2"
                value={form.descricao}
                onChange={handleChange}
                placeholder="Descreva brevemente o produto"
              />
              {errosCampos.descricao && <span className="field-error">{errosCampos.descricao}</span>}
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
          <h2>Produtos em Estoque ({produtosFiltrados.length})</h2>
        </div>

        <div className="search-bar">
          <input
            type="text"
            placeholder="Buscar por nome, código de barras ou categoria..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Imagem</th>
                <th>Produto</th>
                <th>Código de Barras</th>
                <th>Categoria</th>
                <th>Estoque</th>
                <th>Validade</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {produtosFiltrados.length === 0 ? (
                <tr>
                  <td colSpan="7">Nenhum produto encontrado.</td>
                </tr>
              ) : (
                produtosFiltrados.map((p) => (
                  <tr key={p.id}>
                    <td>
                      {p.imagem ? (
                        <img src={p.imagem} alt={p.nome} className="thumb" />
                      ) : (
                        <small>Sem foto</small>
                      )}
                    </td>
                    <td><strong>{p.nome}</strong><br /><small>{p.descricao}</small></td>
                    <td>{p.codigo_barras}</td>
                    <td>{p.categoria}</td>
                    <td>
                      <span className={`badge ${p.quantidade < 5 ? 'badge-low' : 'badge-ok'}`}>
                        {p.quantidade} un. {p.quantidade < 5 && '(Baixo)'}
                      </span>
                    </td>
                    <td>{p.data_validade || '-'}</td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <button className="btn btn-warning" onClick={() => iniciarEdicao(p)}>
                          Editar
                        </button>
                        <button className="btn btn-danger" onClick={() => excluirProduto(p.id)}>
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