import React, { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatRp } from '../data/menuData';

export interface CartItem {
  id: string;
  name: string;
  unitPrice: number;
  image: string;
  quantity: number;
  details?: string;
}

interface OrderDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onBrowseMenu: () => void;
}

interface OrderConfirmation {
  orderNumber: string;
  customerName: string;
  total: number;
  address: string;
}

const FREE_DELIVERY_THRESHOLD = 100;
const DELIVERY_FEE = 10;

export function OrderDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onBrowseMenu,
}: OrderDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'PIX'>('PIX');
  const [formError, setFormError] = useState('');
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const deliveryFee = items.length === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = subtotal + deliveryFee;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setFormError('Por favor, preencha seu nome, telefone e endereço de entrega.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 8) {
      setFormError('Por favor, informe um número de telefone válido (mínimo de 8 dígitos).');
      return;
    }

    setFormError('');
    const orderNum = `BV-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmation({
      orderNumber: orderNum,
      customerName: customerName.trim(),
      total,
      address: address.trim(),
    });
    onClearCart();
  };

  const handleCloseDrawer = () => {
    setConfirmation(null);
    setFormError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#12212B]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-drawer-title"
      onClick={handleCloseDrawer}
    >
      <div
        className="w-full max-w-[440px] h-full bg-[#FFFFFE] flex flex-col shadow-[0_12px_32px_rgba(18,33,43,0.22)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-[#E9DCCB] flex items-center justify-between gap-4 bg-[#FDF6EE]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#C25E1B]" aria-hidden="true" />
            <h2
              id="order-drawer-title"
              className="font-display text-lg font-black uppercase text-[#12212B]"
            >
              Sua Sacola
            </h2>
          </div>
          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="Fechar sacola de pedidos"
            className="w-11 h-11 rounded-full bg-[#FFFFFE] border border-[#E9DCCB] text-[#12212B] flex items-center justify-center hover:bg-[#FCE0BB] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {confirmation ? (
            <div className="py-8 text-center flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-[#34734B]/15 text-[#34734B] flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <span className="mt-4 text-[12px] font-bold uppercase tracking-wider text-[#34734B]">
                Pedido #{confirmation.orderNumber} Confirmado
              </span>
              <h3 className="font-display text-2xl font-black text-[#12212B] mt-1">
                NA CHAPA AGORA
              </h3>
              <p className="mt-2 text-[13px] text-[#66594F] max-w-[300px]">
                Obrigado, {confirmation.customerName}. Seus hambúrgueres estão sendo grelhados na hora e chegarão em {confirmation.address} em 20–30 minutos.
              </p>

              <div className="mt-6 w-full rounded-[16px] bg-[#FDF5E9] p-4 text-left text-[13px] space-y-2 border border-[#E9DCCB]">
                <div className="flex justify-between">
                  <span className="text-[#66594F]">Número do Pedido</span>
                  <span className="font-bold text-[#12212B] tabular-nums">
                    #{confirmation.orderNumber}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#66594F]">Forma de Pagamento</span>
                  <span className="font-bold text-[#12212B]">
                    {paymentMethod === 'PIX' ? 'PIX Instantâneo' : 'Dinheiro na Entrega'}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#E9DCCB]">
                  <span className="font-bold text-[#12212B]">Total</span>
                  <span className="font-extrabold text-[#C25E1B] tabular-nums">
                    {formatRp(confirmation.total)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCloseDrawer}
                className="bv-btn bv-btn--primary mt-6 w-full"
              >
                Voltar para a BurgVoid
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-[#FDF5E9] text-[#C25E1B] flex items-center justify-center">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <h3 className="font-display text-xl font-black text-[#12212B] mt-4">
                SUA SACOLA ESTÁ VAZIA
              </h3>
              <p className="mt-1.5 text-[13px] text-[#66594F] max-w-[260px]">
                Escolha um hambúrguer grelhado na hora ou um combo do nosso cardápio para começar.
              </p>
              <button
                type="button"
                onClick={() => {
                  handleCloseDrawer();
                  onBrowseMenu();
                }}
                className="bv-btn bv-btn--primary mt-6 px-7"
              >
                Ver Cardápio
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Free Delivery Notice */}
              <div className="rounded-[12px] bg-[#FDF5E9] px-4 py-3 text-[12px] font-semibold text-[#12212B] border border-[#E9DCCB]">
                {subtotal >= FREE_DELIVERY_THRESHOLD ? (
                  <span className="text-[#34734B] font-bold">
                    Entrega grátis liberada no seu pedido.
                  </span>
                ) : (
                  <span>
                    Adicione mais{' '}
                    <strong className="text-[#C25E1B] tabular-nums">
                      {formatRp(FREE_DELIVERY_THRESHOLD - subtotal)}
                    </strong>{' '}
                    para ganhar entrega grátis.
                  </span>
                )}
              </div>

              {/* Cart Item List */}
              <ul className="space-y-3" aria-label="Itens na sua sacola">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="rounded-[16px] bg-[#FDF5E9] p-3.5 flex items-start gap-3"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-[10px] object-contain mix-blend-multiply shrink-0 bg-[#FDF5E9]"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-[13px] font-extrabold uppercase text-[#12212B] truncate">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remover ${item.name}`}
                          className="text-[#66594F] hover:text-[#B93824] p-1 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {item.details && (
                        <p className="text-[11px] text-[#66594F] mt-0.5 leading-snug">
                          {item.details}
                        </p>
                      )}

                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <span className="text-[13px] font-extrabold text-[#C25E1B] tabular-nums">
                          {formatRp(item.unitPrice * item.quantity)}
                        </span>

                        <div className="inline-flex items-center gap-1 rounded-full bg-[#FFFFFE] border border-[#E9DCCB] p-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label={`Diminuir quantidade de ${item.name}`}
                            className="w-7 h-7 rounded-full flex items-center justify-center text-[#12212B] hover:bg-[#FCE0BB] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-6 text-center text-[12px] font-bold text-[#12212B] tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label={`Aumentar quantidade de ${item.name}`}
                            className="w-7 h-7 rounded-full flex items-center justify-center text-[#12212B] hover:bg-[#FCE0BB] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Delivery Checkout Form */}
              <form id="checkout-form" onSubmit={handleCheckout} className="space-y-3 pt-4 border-t border-[#E9DCCB]">
                <h3 className="text-[13px] font-extrabold uppercase tracking-wide text-[#12212B]">
                  Detalhes da Entrega
                </h3>

                <div>
                  <label htmlFor="order-name" className="block text-[11px] font-bold text-[#66594F] mb-1">
                    Nome Completo
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="ex: Rafael Oliveira"
                    className="w-full h-11 px-3.5 rounded-[12px] bg-[#FFFFFE] border border-[#E9DCCB] text-[13px] text-[#12212B] placeholder:text-[#66594F] hover:border-[#FD9519]"
                  />
                </div>

                <div>
                  <label htmlFor="order-phone" className="block text-[11px] font-bold text-[#66594F] mb-1">
                    WhatsApp / Telefone
                  </label>
                  <input
                    id="order-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="ex: (11) 99123-4567"
                    className="w-full h-11 px-3.5 rounded-[12px] bg-[#FFFFFE] border border-[#E9DCCB] text-[13px] text-[#12212B] placeholder:text-[#66594F] hover:border-[#FD9519]"
                  />
                </div>

                <div>
                  <label htmlFor="order-address" className="block text-[11px] font-bold text-[#66594F] mb-1">
                    Endereço de Entrega
                  </label>
                  <input
                    id="order-address"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Rua, número, complemento e bairro"
                    className="w-full h-11 px-3.5 rounded-[12px] bg-[#FFFFFE] border border-[#E9DCCB] text-[13px] text-[#12212B] placeholder:text-[#66594F] hover:border-[#FD9519]"
                  />
                </div>

                <div>
                  <span className="block text-[11px] font-bold text-[#66594F] mb-1.5">
                    Forma de Pagamento
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {(['PIX', 'COD'] as const).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`min-h-[42px] rounded-[12px] border text-[12px] font-bold transition-colors cursor-pointer ${
                          paymentMethod === method
                            ? 'bg-[#12212B] text-[#FFFFFE] border-[#12212B]'
                            : 'bg-[#FFFFFE] text-[#12212B] border-[#E9DCCB] hover:border-[#FD9519]'
                        }`}
                      >
                        {method === 'PIX' ? 'PIX Instantâneo' : 'Dinheiro na Entrega'}
                      </button>
                    ))}
                  </div>
                </div>

                {formError && (
                  <p role="alert" className="text-[12px] font-semibold text-[#B93824]">
                    {formError}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Drawer Footer Totals */}
        {items.length > 0 && !confirmation && (
          <div className="px-6 py-4 border-t border-[#E9DCCB] bg-[#FDF6EE] space-y-3">
            <div className="space-y-1 text-[13px] tabular-nums">
              <div className="flex justify-between text-[#66594F]">
                <span>Subtotal</span>
                <span>{formatRp(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#66594F]">
                <span>Entrega</span>
                <span>{deliveryFee === 0 ? 'Grátis' : formatRp(deliveryFee)}</span>
              </div>
              <div className="flex justify-between text-[15px] font-extrabold text-[#12212B] pt-1 border-t border-[#E9DCCB]">
                <span>Total</span>
                <span className="text-[#C25E1B]">{formatRp(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              form="checkout-form"
              className="bv-btn bv-btn--primary w-full min-h-[46px] text-[13px]"
            >
              Finalizar Pedido · {formatRp(total)}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
