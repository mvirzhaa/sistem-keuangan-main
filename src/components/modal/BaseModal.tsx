import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { IoMdClose } from "react-icons/io";
import {
  getExitDelayMs,
  getModalAnimationClasses,
  prefersReducedMotion,
} from "./modalTransition";

export interface BaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  children: React.ReactNode;
  maxWidth?: string;
  showCloseButton?: boolean;
  closeOnBackdropClick?: boolean;
  noPadding?: boolean;
  className?: string;
}

const BaseModal: React.FC<BaseModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  maxWidth = "max-w-md",
  showCloseButton = true,
  closeOnBackdropClick = true,
  noPadding = false,
  className = "",
}) => {
  const [isRendered, setIsRendered] = useState(isOpen);
  const [isClosing, setIsClosing] = useState(false);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const clearPendingTimer = () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    };

    if (isOpen) {
      clearPendingTimer();
      setIsClosing(false);
      setIsRendered(true);
      return clearPendingTimer;
    }

    if (!isRendered) {
      return clearPendingTimer;
    }

    setIsClosing(true);
    const delay = getExitDelayMs(prefersReducedMotion());
    if (delay === 0) {
      setIsRendered(false);
      setIsClosing(false);
      return clearPendingTimer;
    }

    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      setIsRendered(false);
      setIsClosing(false);
    }, delay);

    return clearPendingTimer;
  }, [isOpen, isRendered]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    if (isRendered) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isRendered, isOpen, onClose]);

  if (!isRendered) return null;

  const { backdropClass, panelClass } = getModalAnimationClasses(isClosing);

  return createPortal(
    <div
      className={`fixed inset-0 z-[999999] flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs overflow-y-auto ${backdropClass}`}
      onClick={closeOnBackdropClick && !isClosing ? onClose : undefined}
    >
      <div
        className={`bg-white rounded-xl shadow-2xl w-full ${noPadding ? "" : "p-6"} relative my-auto ${maxWidth} ${panelClass} ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header jika title atau showCloseButton aktif */}
        {(title || showCloseButton) && (
          <div className="flex justify-between items-center mb-4">
            {typeof title === "string" ? (
              <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                {title}
              </h2>
            ) : (
              title || <div />
            )}

            {showCloseButton && (
              <button
                type="button"
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 active:text-gray-800 transition-colors p-1 cursor-pointer"
                aria-label="Tutup modal"
              >
                <IoMdClose size={22} />
              </button>
            )}
          </div>
        )}

        {/* Content Modal */}
        {children}
      </div>
    </div>,
    document.body,
  );
};

export default BaseModal;
