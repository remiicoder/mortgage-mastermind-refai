import { forwardRef, useId, useImperativeHandle } from 'react';
import { LANDING } from '../content/landing.js';
import { useDialog } from '../lib/useDialog.js';
import OptInForm from './OptInForm.jsx';
import styles from './LeadModal.module.css';

const copy = LANDING.modal;

const LeadModal = forwardRef(function LeadModal(_, ref) {
  const { dialogRef, open, close, dialogProps } = useDialog();
  const titleId = useId();
  const descriptionId = useId();

  useImperativeHandle(ref, () => ({
    open() {
      open(dialogRef.current?.querySelector('input[name="firstName"]'));
    },
  }));

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      {...dialogProps}
    >
      <button type="button" className={styles.close} onClick={close} aria-label={copy.closeLabel}>
        <span aria-hidden="true">×</span>
      </button>
      <p className={styles.eyebrow}>{copy.eyebrow}</p>
      <h2 id={titleId} className={styles.heading}>
        {copy.heading}
      </h2>
      <p id={descriptionId} className={styles.subtext}>
        {copy.subtext}
      </p>
      <div className={styles.body}>
        <OptInForm />
      </div>
    </dialog>
  );
});

export default LeadModal;
