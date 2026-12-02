'use client';

import Image from 'next/image';
import { useRef } from 'react';

export function CalendarButton() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const handleOpen = () => {
    dialogRef.current?.showModal();
  };

  const handleClose = () => {
    dialogRef.current?.close();
  };

  return (
    <>
      <button
        onClick={handleOpen}
        className="calendar-fab"
        aria-label="पात्रो खोल्नुहोस्"
        title="पात्रो"
      >
        <Image
          src="/calendar.png"
          alt="पात्रो"
          width={28}
          height={28}
          priority
        />
      </button>

      <dialog
        ref={dialogRef}
        className="calendar-modal"
        aria-labelledby="calendar-modal-title"
        onClose={handleClose}
      >
        <div className="calendar-modal__backdrop" onClick={handleClose} />
        <div className="calendar-modal__content">
          <button
            onClick={handleClose}
            className="calendar-modal__close"
            aria-label="बन्द गर्नुहोस्"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          <div className="calendar-modal__icon">
            <Image
              src="/calendar.png"
              alt=""
              width={48}
              height={48}
            />
          </div>
          <h2 id="calendar-modal-title" className="calendar-modal__title">
            पात्रो सुविधा
          </h2>
          <p className="calendar-modal__message">
            पात्रो सुविधा चाँडै नै उपलब्ध हुनेछ।
          </p>
          <p className="calendar-modal__submessage">
            हामी यस सुविधामा काम गरिरहेका छौं र चाँडै नै वेबसाइटमा अपडेट गर्ने योजना छ।
          </p>
          <button
            onClick={handleClose}
            className="btn btn--primary calendar-modal__button"
          >
            ठीक छ
          </button>
        </div>
      </dialog>
    </>
  );
}
