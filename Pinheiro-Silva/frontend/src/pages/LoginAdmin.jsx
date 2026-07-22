import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginAdmin.css';

export default function LoginAdmin() {
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (usuario === 'admin' && senha === 'admin123') {
      navigate('/admin/dashboard');
    } else {
      alert('Credenciais administrativas inválidas.');
    }
  };

  return (
    <div className="admin-login-wrapper">
      <div className="admin-login-box">
        <h2>Painel ERP - Pinheiro & Silva</h2>
        <p>Acesso exclusivo para colaboradores e administração.</p>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Usuário</label>
            <input type="text" value={usuario} onChange={(e) => setUsuario(e.target.value)} placeholder="Usuário do sistema" required />
          </div>
          <div className="form-group">
            <label>Senha</label>
            <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} placeholder="••••••••" required />
          </div>
          <button type="submit" className="btn-primary" style={{width: '100%'}}>Entrar no Sistema ERP</button>
        </form>
      </div>
    </div>
  );
}