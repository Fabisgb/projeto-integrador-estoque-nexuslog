const db = require('../database');

exports.criar = (req, res) => {
  const { nome, codigo_barras, descricao, quantidade, categoria, data_validade, imagem } = req.body;

  if (!nome || !codigo_barras || !descricao || !categoria) {
    return res.status(400).json({ erro: 'Preencha os campos obrigatórios: nome, código de barras, descrição e categoria.' });
  }

  const sql = `INSERT INTO produtos (nome, codigo_barras, descricao, quantidade, categoria, data_validade, imagem) VALUES (?, ?, ?, ?, ?, ?, ?)`;
  db.run(sql, [nome, codigo_barras, descricao, quantidade || 0, categoria, data_validade || null, imagem || null], function (err) {
    if (err) {
      if (err.message.includes('UNIQUE')) {
        return res.status(409).json({ erro: 'Produto com este código de barras já está cadastrado!' });
      }
      return res.status(500).json({ erro: err.message });
    }
    res.status(201).json({ mensagem: 'Produto cadastrado com sucesso!', id: this.lastID });
  });
};

exports.listar = (req, res) => {
  db.all('SELECT * FROM produtos', [], (err, rows) => {
    if (err) return res.status(500).json({ erro: err.message });
    res.json(rows);
  });
};

exports.atualizar = (req, res) => {
  const { id } = req.params;
  const { nome, codigo_barras, descricao, quantidade, categoria, data_validade, imagem } = req.body;

  if (!nome || !codigo_barras || !descricao || !categoria) {
    return res.status(400).json({ erro: 'Preencha todos os campos obrigatórios.' });
  }

  const sql = `UPDATE produtos SET nome = ?, codigo_barras = ?, descricao = ?, quantidade = ?, categoria = ?, data_validade = ?, imagem = ? WHERE id = ?`;
  db.run(sql, [nome, codigo_barras, descricao, quantidade || 0, categoria, data_validade || null, imagem || null, id], function (err) {
    if (err) {
      if (err.message.includes('UNIQUE')) {
        return res.status(409).json({ erro: 'Produto com este código de barras já está cadastrado!' });
      }
      return res.status(500).json({ erro: err.message });
    }
    if (this.changes === 0) return res.status(404).json({ erro: 'Produto não encontrado.' });
    res.json({ mensagem: 'Produto atualizado com sucesso!' });
  });
};

exports.deletar = (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM produtos WHERE id = ?', [id], function (err) {
    if (err) return res.status(500).json({ erro: err.message });
    if (this.changes === 0) return res.status(404).json({ erro: 'Produto não encontrado.' });
    res.json({ mensagem: 'Produto removido com sucesso!' });
  });
};