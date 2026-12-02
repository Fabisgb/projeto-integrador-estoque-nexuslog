import React, { useState } from 'react';

export default function Login({ aoLogar }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  const preencherDadosTeste = () => {
    setEmail('admin@nexuslog.com.br');
    setSenha('nexus2026');
    setErro('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro('');
    setCarregando(true);

    try {
      const resp = await fetch('https://diver-funny-peacock.abasthan.app/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha })
      });
      const dados = await resp.json();

      if (!resp.ok) {
        setErro(dados.erro || 'Falha na autenticação.');
        setCarregando(false);
        return;
      }

      aoLogar(dados.usuario);
    } catch (err) {
      setErro('Não foi possível conectar ao servidor backend (porta 3001).');
      setCarregando(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem'
      }}
    >
      <div
        style={{
          background: 'white',
          width: '100%',
          maxWidth: '430px',
          borderRadius: '16px',
          padding: '2.25rem',
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.25)'
        }}
      >
        {/* Cabeçalho com Logo NexusLog */}
        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <div
            style={{
              display: 'inline-flex',
              background: '#eff6ff',
              padding: '12px',
              borderRadius: '14px',
              marginBottom: '0.75rem',
              border: '1px solid #bfdbfe'
            }}
          >
            <svg width="42" height="42" viewBox="0 0 48 48" fill="none">
              <path
                d="M24 4L41 13.8V34.2L24 44L7 34.2V13.8L24 4Z"
                stroke="#2563EB"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              <path
                d="M7 13.8L24 23.6L41 13.8"
                stroke="#1E3A8A"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M24 23.6V44"
                stroke="#1E3A8A"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <circle cx="24" cy="23.6" r="4" fill="#0EA5E9" />
            </svg>
          </div>
          <h1 style={{ fontSize: '1.5rem', color: '#0f172a', margin: 0 }}>
            NexusLog <span style={{ fontWeight: 400, color: '#2563eb' }}>Suprimentos</span>
          </h1>
          <p style={{ color: '#64748b', fontSize: '0.9rem', marginTop: '0.3rem' }}>
            Acesso Restrito ao Sistema de Controle de Estoque
          </p>
        </div>

        {erro && <div className="alert alert-error">{erro}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label>E-mail Corporativo</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@nexuslog.com.br"
              required
            />
          </div>

          <div className="form-group" style={{ marginBottom: '1.4rem' }}>
            <label>Senha de Acesso</label>
            <input
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', padding: '0.8rem', fontSize: '1rem' }}
            disabled={carregando}
          >
            {carregando ? 'Autenticando...' : 'Entrar no Sistema'}
          </button>
        </form>

        {/* Cartão de Lembrete para Testes / Avaliação */}
        <div
          style={{
            marginTop: '1.5rem',
            padding: '1rem',
            backgroundColor: '#f8fafc',
            border: '1px dashed #94a3b8',
            borderRadius: '10px',
            fontSize: '0.84rem',
            color: '#334155'
          }}
        >
          <div style={{ fontWeight: 700, color: '#1e3a8a', marginBottom: '0.35rem' }}>
            🔑 Credenciais para Avaliação / Teste:
          </div>
          <div>
            <strong>Login:</strong> admin@nexuslog.com.br
          </div>
          <div>
            <strong>Senha:</strong> nexus2026
          </div>
          <button
            type="button"
            onClick={preencherDadosTeste}
            style={{
              marginTop: '0.6rem',
              background: '#e0e7ff',
              color: '#1e3a8a',
              border: 'none',
              padding: '0.35rem 0.75rem',
              borderRadius: '6px',
              fontSize: '0.8rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            Preencher automaticamente
          </button>
        </div>
      </div>
    </div>
  );
}