import React, { useEffect, useState } from 'react';
import { useStoreSettings } from '../../context/StoreSettingsContext.js';

interface IntroSplashProps {
  onComplete: () => void;
}

const SHOW_MS = 3200;

export const IntroSplash: React.FC<IntroSplashProps> = ({ onComplete }) => {
  const [leaving, setLeaving] = useState(false);
  const [started, setStarted] = useState(false);
  const { logoUrl, settings } = useStoreSettings();

  const close = () => {
    if (leaving) return;
    setLeaving(true);
    window.setTimeout(onComplete, 600);
  };

  useEffect(() => {
    const kick = window.setTimeout(() => setStarted(true), 30);
    const timer = window.setTimeout(close, SHOW_MS);
    return () => {
      window.clearTimeout(kick);
      window.clearTimeout(timer);
    };
  }, []);

  const hours = settings.STORE_HOURS || '06:00 – 21:00 (Thứ 2 – Chủ Nhật)';

  return (
    <div
      role="dialog"
      aria-label="Giới thiệu BÁNH MÌ 0"
      onClick={close}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-brand-cream text-brand-brown px-6 cursor-pointer transition-opacity duration-500 motion-reduce:transition-none ${
        leaving ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center text-center max-w-md animate-fade-in">
        <div className="p-1.5 rounded-full border border-brand-brown/25">
          <img
            src={logoUrl}
            alt="Logo BÁNH MÌ 0"
            className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover border-2 border-brand-brown"
          />
        </div>

        <h1 className="mt-8 text-4xl sm:text-5xl font-extrabold tracking-tight">
          BÁNH MÌ <span className="text-brand-red">0</span>
        </h1>

        <div className="my-5 w-10 h-px bg-brand-brown/30" />

        <p className="text-lg sm:text-xl font-semibold text-brand-brown">
          Tròn vị mỗi ngày, nóng giòn từng ổ
        </p>

        <p className="mt-3 text-sm sm:text-base text-brand-brown/70 leading-relaxed">
          Bánh mì nướng nóng liên tục trong ngày. Không bán bánh cũ nguội.
        </p>

        <p className="mt-6 text-xs text-brand-brown/55">Mở cửa: {hours}</p>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          close();
        }}
        className="absolute bottom-8 text-xs font-medium text-brand-brown/60 hover:text-brand-brown underline underline-offset-4 py-2 px-4"
      >
        Bỏ qua
      </button>

      <div
        className="absolute bottom-0 left-0 h-1 bg-brand-red ease-linear"
        style={{
          width: started ? '100%' : '0%',
          transition: `width ${SHOW_MS}ms linear`,
        }}
      />
    </div>
  );
};
