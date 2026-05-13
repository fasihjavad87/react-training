// components/Modal/ModalContainer.jsx

import { useEffect, useState } from 'react';
import ConfirmModal2 from './ConfirmModal2';
import { modalListeners } from './modal';

const ModalContainerConfirm = () => {

    const [modals, setModals] = useState([]);

    useEffect(() => {

        const listener = (modal) => {

            setModals(prev => [...prev, modal]);

            document.body.style.overflow = 'hidden';
        };

        modalListeners.push(listener);

        return () => {
            const index = modalListeners.indexOf(listener);

            if (index > -1) {
                modalListeners.splice(index, 1);
            }
        };

    }, []);

    const closeModal = (id, result, resolve) => {

        setModals(prev => prev.filter(m => m.id !== id));

        resolve(result);

        setTimeout(() => {

            if (document.querySelectorAll('[data-modal]').length <= 1) {
                document.body.style.overflow = 'auto';
            }

        }, 50);
    };

    return (
        <>
            {
                modals.map(modal => (
                    <div key={modal.id} data-modal>

                        <ConfirmModal2
                            modal={modal}
                            onClose={(result) => {
                                closeModal(
                                    modal.id,
                                    result,
                                    modal.resolve
                                );
                            }}
                        />

                    </div>
                ))
            }
        </>
    );
};

export default ModalContainerConfirm;