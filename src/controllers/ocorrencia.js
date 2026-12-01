const db = require('../db');

const criar = (req, res) => {
    const { usuarioId, local, tipoResiduo, nivelRisco } = req.body;
    const query = 'INSERT INTO ocorrencia (usuarioId, local, tipoResiduo, nivelRisco) VALUES (?, ?, ?, ?)';
    
    db.query(query, [usuarioId, local, tipoResiduo, nivelRisco], (err, result) => {
        if (err) return res.status(500).json({ erro: err.message });
        res.status(201).json({ mensagem: 'Ocorrência registrada com sucesso!' });
    });
};

const listar = (req, res) => {
    db.query('SELECT * FROM ocorrencia', (err, results) => {
        if (err) return res.status(500).json({ erro: err.message });
        res.json(results);
    });
};

const atualizar = (req, res) => {
    const { id } = req.params;
    const { local, tipoResiduo, nivelRisco, status } = req.body;
    const query = 'UPDATE ocorrencia SET local = ?, tipoResiduo = ?, nivelRisco = ?, status = ? WHERE id = ?';
    
    db.query(query, [local, tipoResiduo, nivelRisco, status, id], (err, result) => {
        if (err) return res.status(500).json({ erro: err.message });
        res.json({ mensagem: 'Ocorrência atualizada com sucesso!' });
    });
};

const excluir = (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM ocorrencia WHERE id = ?', [id], (err, result) => {
        if (err) return res.status(500).json({ erro: err.message });
        res.json({ mensagem: 'Ocorrência removida com sucesso!' });
    });
};

const resumoTratados = (req, res) => {
    const query = "SELECT COUNT(*) as total FROM ocorrencia WHERE status = 'Tratado'";
    
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ erro: err.message });
        res.json({ total_residuos_tratados: results[0].total });
    });
};

module.exports = {
    criar,
    listar,
    atualizar,
    excluir,
    resumoTratados
};