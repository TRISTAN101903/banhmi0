import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStoreSettings } from '../../context/StoreSettingsContext.js';

interface IntroSplashProps {
  onComplete: () => void;
}

export const IntroSplash: React.FC<IntroSplashProps> = ({ onComplete }) => {
  const [leaving, setLeaving] = useState(false);
  const { logoUrl, showcaseUrl, settings } = useStoreSettings();
  const navigate = useNavigate();

  const close = (to?: string) => {
    if (leaving) return;
    setLeaving(true);
    window.setTimeout(() => {
      onComplete();
      if (to) navigate(to);
    }, 650);
  };

  useEffect(() => {
    const timer = window.setTimeout(() => close(), 4500);
    return () => window.clearTimeout(timer);
  }, []);

  const hours = settings.STORE_HOURS || '06:00 – 21:00 (Thứ 2 – Chủ Nhật)';
  const address = settings.STORE_ADDRESS || '';

  return (
    <div
      role="dialog"
      aria-label="Giới thiệu BÁNH MÌ 0"
      className={`fixed inset-0 z-50 flex flex-col md:flex-row bg-brand-brown-dark text-white transition-transform duration-700 ease-in-out motion-reduce:transition-none ${
        leaving ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className="relative h-[44%] md:h-full md:w-1/2 overflow-hidden bg-brand-brown">
        <img
          src={showcaseUrl}
          alt="Quầy bánh mì BÁNH MÌ 0"
          decoding="async"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-1 md:w-1/2 flex flex-col justify-center px-7 sm:px-12 lg:px-20 py-8">
        <img
          src={logoUrl}
          alt="Logo BÁNH MÌ 0"
          className="w-14 h-14 rounded-full object-cover border border-white/30 mb-6"
        />

        <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
          BÁNH MÌ <span className="text-[#E8553A]">0</span>
        </h1>

        <p className="mt-4 text-lg sm:text-xl text-brand-cream max-w-md leading-relaxed">
          Bánh mì nướng nóng liên tục trong ngày. Không bán bánh cũ nguội.
        </p>

        <div className="mt-6 space-y-1 text-sm text-brand-cream/70">
          <p>Mở cửa: {hours}</p>
          {address && <p>{address}</p>}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => close('/menu')}
            className="px-7 py-3 rounded-full bg-brand-cream text-brand-brown-dark font-bold text-sm hover:bg-white transition-colors"
          >
            Xem thực đơn
          </button>
          <button
            type="button"
            onClick={() => close()}
            className="text-sm font-semibold text-brand-cream/80 hover:text-white underline underline-offset-4 py-2"
          >
            Vào trang chủ
          </button>
        </div>
      </div>
    </div>
  );
};
