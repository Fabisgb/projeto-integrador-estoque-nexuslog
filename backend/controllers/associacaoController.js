const db = require('../database');

exports.associar = (req, res) => {
  const { produto_id, fornecedor_id } = req.body;

  if (!produto_id || !fornecedor_id) {
    return res.status(400).json({ erro: 'Informe produto_id e fornecedor_id.' });
  }

  const sql = `INSERT INTO produto_fornecedor (produto_id, fornecedor_id) VALUES (?, ?)`;
  db.run(sql, [produto_id, fornecedor_id], function (err) {
    if (err) {
      if (err.message.includes('UNIQUE') || err.message.includes('PRIMARY KEY')) {
        return res.status(409).json({ erro: 'Fornecedor já está associado a este produto!' });
      }
      return res.status(500).json({ erro: err.message });
    }
    res.status(201).json({ mensagem: 'Fornecedor associado com sucesso ao produto!' });
  });
};

exports.desassociar = (req, res) => {
  const { produto_id, fornecedor_id } = req.params;

  const sql = `DELETE FROM produto_fornecedor WHERE produto_id = ? AND fornecedor_id = ?`;
  db.run(sql, [produto_id, fornecedor_id], function (err) {
    if (err) return res.status(500).json({ erro: err.message });
    if (this.changes === 0) return res.status(404).json({ erro: 'Associação não encontrada.' });
    res.json({ mensagem: 'Fornecedor desassociado com sucesso!' });
  });
};

exports.listarFornecedoresPorProduto = (req, res) => {
  const { produto_id } = req.params;
  const sql = `
    SELECT f.* FROM fornecedores f
    INNER JOIN produto_fornecedor pf ON f.id = pf.fornecedor_id
    WHERE pf.produto_id = ?
  `;
  db.all(sql, [produto_id], (err, rows) => {
    if (err) return res.status(500).json({ erro: err.message });
    res.json(rows);
  });
};

exports.listarProdutosPorFornecedor = (req, res) => {
  const { fornecedor_id } = req.params;
  const sql = `
    SELECT p.* FROM produtos p
    INNER JOIN produto_fornecedor pf ON p.id = pf.produto_id
    WHERE pf.fornecedor_id = ?
  `;
  db.all(sql, [fornecedor_id], (err, rows) => {
    if (err) return res.status(500).json({ erro: err.message });
    res.json(rows);
  });
};