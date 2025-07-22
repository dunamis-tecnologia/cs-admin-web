import React from 'react';
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  TransitionChild,
} from '@headlessui/react';
import { XMarkIcon } from '@heroicons/react/24/outline';

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
}

const Drawer: React.FC<DrawerProps> = ({ open, onClose, children, title }) => {
  return (
    <Dialog open={open} onClose={onClose} className="relative z-40">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-gray-500/75 transition-opacity duration-500 ease-in-out data-closed:opacity-0"
      />
      <div className="fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="pointer-events-none fixed inset-y-0 left-0 flex max-w-full pr-10">
            <DialogPanel
              transition
              className="pointer-events-auto relative w-72 max-w-md transform transition duration-500 ease-in-out data-closed:-translate-x-full sm:duration-700 bg-white shadow-xl h-full flex flex-col"
            >
              <TransitionChild>
                <div className="absolute top-0 right-0 -mr-8 flex pt-4 pr-2 duration-500 ease-in-out data-closed:opacity-0 sm:-mr-10 sm:pr-4">
                  <button
                    type="button"
                    onClick={onClose}
                    className="relative rounded-md text-gray-300 hover:text-gray-700 focus:ring-2 focus:ring-gray-700 focus:outline-none"
                  >
                    <span className="absolute -inset-2.5" />
                    <span className="sr-only">Fechar painel</span>
                    <XMarkIcon aria-hidden="true" className="size-6" />
                  </button>
                </div>
              </TransitionChild>
              {title && (
                <div className="px-4 py-2 border-b">
                  <h2 className="text-base font-semibold text-gray-900">{title}</h2>
                </div>
              )}
              <div className="flex-1 overflow-y-auto px-4 py-4">{children}</div>
            </DialogPanel>
          </div>
        </div>
      </div>
    </Dialog>
  );
};

export default Drawer;

