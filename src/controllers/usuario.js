const db = require('../db');

const criar = (req, res) => {
    const { nome, email, senha } = req.body;
    const query = 'INSERT INTO usuario (nome, email, senha) VALUES (?, ?, PASSWORD(?))';
    
    db.query(query, [nome, email, senha], (err, result) => {
        if (err) return res.status(500).json({ erro: err.message });
        res.status(201).json({ mensagem: 'Usuário cadastrado com sucesso!' });
    });
};

const listar = (req, res) => {
    db.query('SELECT id, nome, email FROM usuario', (err, results) => {
        if (err) return res.status(500).json({ erro: err.message });
        res.json(results);
    });
};

const atualizar = (req, res) => {
    const { id } = req.params;
    const { nome, email } = req.body;
    db.query('UPDATE usuario SET nome = ?, email = ? WHERE id = ?', [nome, email, id], (err, result) => {
        if (err) return res.status(500).json({ erro: err.message });
        res.json({ mensagem: 'Usuário atualizado com sucesso!' });
    });
};

const excluir = (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM usuario WHERE id = ?', [id], (err, result) => {
        if (err) return res.status(500).json({ erro: err.message });
        res.json({ mensagem: 'Usuário removido com sucesso!' });
    });
};

const login = (req, res) => {
    const { email, senha } = req.body;
    const query = 'SELECT id, nome FROM usuario WHERE email = ? AND senha = PASSWORD(?)';
    
    db.query(query, [email, senha], (err, results) => {
        if (err) return res.status(500).json({ erro: err.message });
        
        if (results.length > 0) {
            res.json({ mensagem: 'Login realizado com sucesso!', usuario: results[0] });
        } else {
            res.status(401).json({ erro: 'Email ou senha incorretos.' });
        }
    });
};

module.exports = {
    criar,
    listar,
    atualizar,
    excluir,
    login
};