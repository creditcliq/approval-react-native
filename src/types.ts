export interface ApprovalProps {
  /** Your Public Key */
  publicKey: string;
  /** module */
  modules: ('income' | 'credit' | 'recova' | 'identity')[];
  /** incomeForm */
  incomeForm?: string;
  /** Callback when verification is successful */
  onSuccess: (data: any) => void;
  /** Callback when user closes the modal or verification fails/cancels */
  onClose: () => void;
  /** Controls the visibility of the modal */
  isVisible: boolean;
}
