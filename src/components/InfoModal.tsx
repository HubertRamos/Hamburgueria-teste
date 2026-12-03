import React, { useState } from 'react';
import { CheckCircle2, Smartphone, X } from 'lucide-react';

interface InfoModalProps {
  mode: { type: 'app'; store: 'Google Play' | 'App Store' } | { type: 'contact' } | null;
  onClose: () => void;
}

export function InfoModal({ mode, onClose }: InfoModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  if (!mode) return null;

  const handleSubmitContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || !message.trim()) {
      setError('Por favor, informe seu nome, um e-mail válido e sua mensagem.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#12212B]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[460px] bg-[#FFFFFE] rounded-[24px] p-6 sm:p-7 shadow-[0_12px_32px_rgba(18,33,43,0.22)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h2
            id="info-modal-title"
            className="font-display text-xl font-black uppercase text-[#12212B]"
          >
            {mode.type === 'app' ? `BurgVoid na ${mode.store}` : 'Contato & Eventos'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar modal"
            className="w-11 h-11 rounded-full bg-[#FDF5E9] text-[#12212B] flex items-center justify-center hover:bg-[#FCE0BB] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {mode.type === 'app' ? (
          <div className="mt-4 text-center">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-[#FCE0BB] text-[#C25E1B] flex items-center justify-center">
              <Smartphone className="w-7 h-7" />
            </div>
            <p className="mt-3 text-[13px] text-[#66594F] leading-[1.5]">
              Aponte a câmera do seu celular para o QR Code abaixo para baixar o app na {mode.store} e fazer seu pedido sem filas na nossa unidade de São Paulo.
            </p>

            {/* Clean Stylized QR Block */}
            <div className="mt-5 mx-auto w-36 h-36 rounded-2xl bg-[#FDF5E9] border border-[#E9DCCB] p-3 grid grid-cols-5 grid-rows-5 gap-1.5">
              {Array.from({ length: 25 }).map((_, idx) => {
                const filled =
                  [0, 1, 2, 4, 5, 6, 10, 12, 14, 16, 18, 20, 22, 23, 24].includes(idx);
                return (
                  <span
                    key={idx}
                    className={`rounded-[3px] ${
                      filled ? 'bg-[#12212B]' : 'bg-[#E9DCCB]/40'
                    }`}
                  />
                );
              })}
            </div>

            <div className="mt-4 text-[12px] font-bold text-[#C25E1B]">
              R$ 15,00 de desconto no 1º pedido pelo app com o cupom VOIDAPP
            </div>

            <button
              type="button"
              onClick={onClose}
              className="bv-btn bv-btn--primary mt-5 w-full"
            >
              Concluir
            </button>
          </div>
        ) : sent ? (
          <div className="mt-6 py-4 text-center flex flex-col items-center">
            <CheckCircle2 className="w-10 h-10 text-[#34734B]" />
            <h3 className="font-display text-lg font-black text-[#12212B] mt-3">
              MENSAGEM RECEBIDA
            </h3>
            <p className="mt-1.5 text-[13px] text-[#66594F]">
              Nossa equipe responderá para {email} em até 2 horas.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="bv-btn bv-btn--primary mt-5 w-full"
            >
              Fechar
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmitContact} className="mt-4 space-y-3.5">
            <p className="text-[13px] text-[#66594F]">
              Planejando um almoço corporativo ou evento particular? Envie uma mensagem abaixo.
            </p>

            <div>
              <label htmlFor="contact-name" className="block text-[11px] font-bold text-[#66594F] mb-1">
                Seu Nome
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Seu nome completo"
                className="w-full h-11 px-3.5 rounded-[12px] bg-[#FFFFFE] border border-[#E9DCCB] text-[13px] text-[#12212B]"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-[11px] font-bold text-[#66594F] mb-1">
                E-mail
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="voce@exemplo.com.br"
                className="w-full h-11 px-3.5 rounded-[12px] bg-[#FFFFFE] border border-[#E9DCCB] text-[13px] text-[#12212B]"
              />
            </div>

            <div>
              <label htmlFor="contact-msg" className="block text-[11px] font-bold text-[#66594F] mb-1">
                Mensagem ou Detalhes do Evento
              </label>
              <textarea
                id="contact-msg"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Conte sobre o seu pedido ou solicitação de evento..."
                className="w-full p-3.5 rounded-[12px] bg-[#FFFFFE] border border-[#E9DCCB] text-[13px] text-[#12212B] resize-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-[12px] font-semibold text-[#B93824]">
                {error}
              </p>
            )}

            <button type="submit" className="bv-btn bv-btn--primary w-full min-h-[46px]">
              Enviar Mensagem
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
