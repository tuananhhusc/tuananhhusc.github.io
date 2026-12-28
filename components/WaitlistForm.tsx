'use client';

import { useState, useRef } from 'react';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function WaitlistForm() {
  const [email, setEmail] = useState('');
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const validateEmail = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) {
      return 'Vui lòng nhập địa chỉ email để nhận thông báo khai giảng và bộ tài liệu Altium.';
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
      return 'Email chưa đúng định dạng (ví dụ: tenban@gmail.com). Vui lòng kiểm tra lại.';
    }
    return '';
  };

  const handleBlur = () => {
    setTouched(true);
    if (status === 'success') return;
    const errorText = validateEmail(email);
    if (errorText) {
      setStatus('error');
      setMessage(errorText);
    } else if (status === 'error') {
      setStatus('idle');
      setMessage('');
    }
  };

  const handleChange = (value: string) => {
    setEmail(value);
    if (touched && status === 'error') {
      const errorText = validateEmail(value);
      if (!errorText) {
        setStatus('idle');
        setMessage('');
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    const errorText = validateEmail(email);

    if (errorText) {
      setStatus('error');
      setMessage(errorText);
      inputRef.current?.focus();
      return;
    }

    setStatus('submitting');
    window.setTimeout(() => {
      setStatus('success');
      setMessage('Đã ghi nhận email của bạn! Bộ tài liệu Altium và thông báo ưu đãi 30% sẽ được gửi khi mở cổng.');
      setEmail('');
      setTouched(false);
    }, 260);
  };

  const handleReset = () => {
    setStatus('idle');
    setMessage('');
    setEmail('');
    setTouched(false);
    window.setTimeout(() => inputRef.current?.focus(), 0);
  };

  const isError = status === 'error';
  const describedBy = isError ? 'waitlist-error waitlist-helper' : 'waitlist-helper';

  return (
    <div className="waitlist-wrap">
      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="waitlist-email" className="waitlist-label">
          Địa chỉ email nhận ưu đãi &amp; tài liệu Altium
          <span className="waitlist-required" aria-hidden="true">*</span>
        </label>

        <div className="waitlist-form-block">
          <input
            ref={inputRef}
            id="waitlist-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            className="waitlist-text-input"
            placeholder="vi-du@gmail.com"
            value={email}
            onChange={(e) => handleChange(e.target.value)}
            onBlur={handleBlur}
            aria-invalid={isError}
            aria-describedby={describedBy}
            disabled={status === 'submitting' || status === 'success'}
            required
          />
          <button
            type="submit"
            className="vlu-flag-btn vlu-flag-btn--navy"
            disabled={status === 'submitting' || status === 'success'}
          >
            {status === 'submitting'
              ? 'Đang lưu...'
              : status === 'success'
                ? 'Đã đăng ký'
                : 'Đăng ký giữ chỗ'}
          </button>
        </div>

        <p id="waitlist-helper" className="waitlist-helper">
          Chỉ gửi thông báo lịch khai giảng khóa học và liên kết tải thư viện 3D Altium.
        </p>

        {status === 'error' && (
          <div id="waitlist-error" className="form-feedback-msg form-feedback-msg--error" role="alert">
            <span>{message}</span>
          </div>
        )}

        {status === 'success' && (
          <div className="form-feedback-msg form-feedback-msg--success" role="status" aria-live="polite">
            <span>{message}</span>
            <button type="button" className="form-reset-link" onClick={handleReset}>
              Đăng ký email khác
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
