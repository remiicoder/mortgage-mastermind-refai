import { useCallback, useRef } from 'react';

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled])';

export function useDialog() {
  const dialogRef = useRef(null);
  const openerRef = useRef(null);

  const open = useCallback((focusTarget) => {
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    focusTarget?.focus();
  }, []);

  const close = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  function onClick(event) {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const rect = dialog.getBoundingClientRect();
    const inside =
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom;
    if (!inside) dialog.close();
  }

  function onClose() {
    const opener = openerRef.current;
    if (opener && document.contains(opener)) opener.focus();
  }

  function onKeyDown(event) {
    if (event.key !== 'Tab' || event.altKey || event.ctrlKey || event.metaKey) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const focusable = [...dialog.querySelectorAll(FOCUSABLE)].filter(
      (element) => element.tabIndex !== -1 && !element.closest('[aria-hidden="true"]'),
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return { dialogRef, open, close, dialogProps: { onClick, onClose, onKeyDown } };
}
