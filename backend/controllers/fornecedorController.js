const db = require('../database');

exports.criar = (req, res) => {
  const { nome, cnpj, endereco, telefone, email, contato_principal } = req.body;

  if (!nome || !cnpj || !endereco || !telefone || !email || !contato_principal) {
    return res.status(400).json({ erro: 'Todos os campos obrigatórios devem ser preenchidos.' });
  }

  const sql = `INSERT INTO fornecedores (nome, cnpj, endereco, telefone, email, contato_principal) VALUES (?, ?, ?, ?, ?, ?)`;
  db.run(sql, [nome, cnpj, endereco, telefone, email, contato_principal], function (err) {
    if (err) {
      if (err.message.includes('UNIQUE')) {
        return res.status(409).json({ erro: 'Fornecedor com esse CNPJ já está cadastrado!' });
      }
      return res.status(500).json({ erro: err.message });
    }
    res.status(201).json({ mensagem: 'Fornecedor cadastrado com sucesso!', id: this.lastID });
  });
};

exports.listar = (req, res) => {
  db.all('SELECT * FROM fornecedores', [], (err, rows) => {
    if (err) return res.status(500).json({ erro: err.message });
    res.json(rows);
  });
};

exports.atualizar = (req, res) => {
  const { id } = req.params;
  const { nome, cnpj, endereco, telefone, email, contato_principal } = req.body;

  if (!nome || !cnpj || !endereco || !telefone || !email || !contato_principal) {
    return res.status(400).json({ erro: 'Todos os campos obrigatórios devem ser preenchidos.' });
  }

  const sql = `UPDATE fornecedores SET nome = ?, cnpj = ?, endereco = ?, telefone = ?, email = ?, contato_principal = ? WHERE id = ?`;
  db.run(sql, [nome, cnpj, endereco, telefone, email, contato_principal, id], function (err) {
    if (err) {
      if (err.message.includes('UNIQUE')) {
        return res.status(409).json({ erro: 'Fornecedor com esse CNPJ já está cadastrado!' });
      }
      return res.status(500).json({ erro: err.message });
    }
    if (this.changes === 0) return res.status(404).json({ erro: 'Fornecedor não encontrado.' });
    res.json({ mensagem: 'Fornecedor atualizado com sucesso!' });
  });
};

exports.deletar = (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM fornecedores WHERE id = ?', [id], function (err) {
    if (err) return res.status(500).json({ erro: err.message });
    if (this.changes === 0) return res.status(404).json({ erro: 'Fornecedor não encontrado.' });
    res.json({ mensagem: 'Fornecedor removido com sucesso!' });
  });
};