import React, { useState, useRef, useEffect } from 'react';

interface DeveloperPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const DeveloperPasswordModal: React.FC<DeveloperPasswordModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [password, setPassword] = useState('');
  const [isError, setIsError] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setPassword('');
      setIsError(false);
      setIsShaking(false);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Verify using closure-protected window._checkDevAccess
    const isValid = typeof window._checkDevAccess === 'function' && window._checkDevAccess(password);

    if (isValid) {
      setIsError(false);
      setPassword('');
      onSuccess();
    } else {
      setIsError(true);
      setIsShaking(true);
      setPassword('');
      setTimeout(() => {
        setIsShaking(false);
        inputRef.current?.focus();
      }, 350);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(10, 10, 15, 0.95)' }}
    >
      <div
        className="w-full max-w-[360px] bg-[#12121a] border border-[#1e1e2e] rounded-xl p-8 shadow-2xl text-center relative screen-fade-in"
      >
        {/* Title & Subtitle */}
        <h2 className="font-cinzel text-[18px] font-bold text-[#c9a84c] tracking-wider mb-1">
          DEVELOPER ACCESS
        </h2>
        <p className="font-inter text-[12px] text-[#888899] mb-6">
          Restricted
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5 text-left">
            <input
              ref={inputRef}
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (isError) setIsError(false);
              }}
              placeholder="Enter access key..."
              className={`w-full px-3.5 py-2.5 bg-[#0a0a0f] border ${
                isError ? 'border-[#e74c3c]' : 'border-[#1e1e2e] focus:border-[#c9a84c]'
              } rounded text-[#f0f0f0] font-inter text-sm outline-none transition-colors ${
                isShaking ? 'animate-shake' : ''
              }`}
            />
            {isError && (
              <p className="text-[12px] text-[#e74c3c] font-inter text-left pl-1">
                Access denied.
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-transparent border border-[#c9a84c] text-[#c9a84c] hover:bg-[#c9a84c]/15 active:bg-[#c9a84c]/25 rounded font-cinzel text-[13px] font-bold tracking-widest transition-all duration-150 cursor-pointer"
          >
            ENTER
          </button>
        </form>

        {/* Cancel link */}
        <div className="mt-5 text-center">
          <button
            type="button"
            onClick={onClose}
            className="text-[11px] text-[#888899] hover:text-[#f0f0f0] font-inter transition-colors cursor-pointer"
          >
            ✕ Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
