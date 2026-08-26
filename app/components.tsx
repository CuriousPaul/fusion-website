"use client";

import { createContext, useContext, useRef, useState } from "react";

export type FaqItem = { q: string; a: string };
type ButtonVariant = "primary" | "ghost";

const DetailsContext = createContext<(() => void) | null>(null);

function shareText() {
  return "우리 둘이 한번 같이 보면 좋겠어. Fusion Korea에서 부부를 위한 3일 관계 워크숍을 준비하고 있어.";
}

export function ShareButton({ label, variant = "primary" }: { label: string; variant?: ButtonVariant }) {
  const [status, setStatus] = useState<string | null>(null);

  async function handleShare() {
    const text = shareText();
    try {
      if (navigator.share) {
        await navigator.share({ title: "Fusion Korea", text, url: window.location.href });
        return;
      }
      await navigator.clipboard.writeText(`${text}\n${window.location.href}`);
      setStatus("메시지와 링크를 복사했어요.");
    } catch {
      setStatus("공유를 취소했거나 복사하지 못했어요.");
    }
  }

  return (
    <div className="share">
      <button className={`btn btn--${variant}`} type="button" onClick={handleShare}>
        {label}
      </button>
      {status && <p className="share__status" role="status">{status}</p>}
    </div>
  );
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <div className="faq">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <article className="faq__item" key={item.q}>
            <h3 className="faq__heading">
              <button
                className="faq__trigger"
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span>{item.q}</span><span className="faq__icon" aria-hidden="true">{isOpen ? "−" : "+"}</span>
              </button>
            </h3>
            {isOpen && <div className="faq__panel"><p>{item.a}</p></div>}
          </article>
        );
      })}
    </div>
  );
}

export function DetailsProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const open = () => dialogRef.current?.showModal();
  return (
    <DetailsContext.Provider value={open}>
      {children}
      <dialog className="details-dialog" ref={dialogRef} aria-labelledby="details-title">
        <div className="details-dialog__panel">
          <h2 className="details-dialog__title" id="details-title">신청하기</h2>
          <p>참가비는 아래 계좌로 입금해 주세요.</p>
          <p className="details-dialog__account"><strong>토스뱅크 1002-4710-6716</strong><span>펀더멘탈</span></p>
          <a className="details-dialog__payment-link" href="https://www.payapp.kr/L/z4jo29" target="_blank" rel="noreferrer">
            카드로 결제하기 <span aria-hidden="true">↗</span>
          </a>
          <p className="details-dialog__hint">워크샵 장소는 서울 강남 부근이며, 구체적인 일정은 확정되는 대로 안내드립니다.</p>
          <div className="details-dialog__actions"><button className="btn btn--primary" type="button" onClick={() => dialogRef.current?.close()}>확인했어요</button></div>
        </div>
      </dialog>
    </DetailsContext.Provider>
  );
}

export function DetailsCtaButton({ label, variant = "primary" }: { label: string; variant?: ButtonVariant }) {
  const open = useContext(DetailsContext);
  return <button className={`btn btn--${variant}`} type="button" onClick={open ?? undefined}>{label}</button>;
}

export function StickyShareBar() {
  return <div className="sticky-share"><ShareButton label="배우자에게 보내기" /><a className="sticky-share__link" href="#cta">참가 안내</a></div>;
}
