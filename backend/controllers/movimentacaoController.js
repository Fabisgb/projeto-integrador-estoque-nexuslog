const db = require('../database');

exports.registrar = (req, res) => {
  const { produto_id, tipo, quantidade, motivo, usuario } = req.body;
  const qtd = Number(quantidade);

  if (!produto_id || !tipo || !qtd || qtd <= 0 || !motivo) {
    return res.status(400).json({ erro: 'Preencha todos os campos com uma quantidade válida.' });
  }

  db.get('SELECT quantidade, nome FROM produtos WHERE id = ?', [produto_id], (err, produto) => {
    if (err) return res.status(500).json({ erro: err.message });
    if (!produto) return res.status(404).json({ erro: 'Produto não encontrado.' });

    if (tipo === 'SAIDA' && produto.quantidade < qtd) {
      return res.status(400).json({
        erro: `Estoque insuficiente! Saldo atual de "${produto.nome}": ${produto.quantidade} un.`
      });
    }

    const novaQuantidade = tipo === 'ENTRADA' ? produto.quantidade + qtd : produto.quantidade - qtd;
    const dataHora = new Date().toLocaleString('pt-BR');

    db.run('UPDATE produtos SET quantidade = ? WHERE id = ?', [novaQuantidade, produto_id], (errUpd) => {
      if (errUpd) return res.status(500).json({ erro: errUpd.message });

      const sqlHist = `INSERT INTO movimentacoes (produto_id, tipo, quantidade, motivo, usuario, data_hora) VALUES (?, ?, ?, ?, ?, ?)`;
      db.run(sqlHist, [produto_id, tipo, qtd, motivo, usuario || 'Admin NexusLog', dataHora], function (errIns) {
        if (errIns) return res.status(500).json({ erro: errIns.message });
        res.status(201).json({
          mensagem: `${tipo === 'ENTRADA' ? 'Entrada' : 'Saída'} registrada com sucesso! Novo saldo: ${novaQuantidade} un.`
        });
      });
    });
  });
};

exports.listar = (req, res) => {
  const sql = `
    SELECT m.*, p.nome AS produto_nome, p.codigo_barras
    FROM movimentacoes m
    INNER JOIN produtos p ON m.produto_id = p.id
    ORDER BY m.id DESC
  `;
  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).json({ erro: err.message });
    res.json(rows);
  });
};