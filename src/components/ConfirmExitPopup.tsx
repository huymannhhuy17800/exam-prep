import { useEffect } from "react";

interface ConfirmExitPopupProps {
    isOpen: boolean;
    onConfirm: () => void;
    onCancel: () => void;
}

function ConfirmExitPopup({ isOpen, onConfirm, onCancel }: ConfirmExitPopupProps) {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <>
            {/* Overlay */}
            <div
                className="fixed inset-0 backdrop-blur-sm transition-all duration-300 z-40"
                onClick={onCancel}
            />

            {/* Popup */}
            <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50">
                <div className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-96 space-y-6">
                    {/* Icon */}
                    <div className="flex justify-center">
                        <div className="w-10 h-10 flex items-center justify-center">
                            <span className="text-3xl">⚠️</span>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="text-center space-y-2">
                        <h2 className="text-2xl font-bold text-gray-800">Quit The Exam?</h2>
                        <p className="text-sm text-red-500 font-semibold">
                            ⚠️ All your answers will be lost and you'll have to start the exam again.
                        </p>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-4">
                        <button
                            onClick={onCancel}
                            className="flex-1 py-3 px-6 rounded-lg font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition-all duration-200 cursor-pointer"
                        >
                            Stay
                        </button>
                        <button
                            onClick={onConfirm}
                            className="flex-1 py-3 px-6 rounded-lg font-semibold bg-red-600 text-white hover:bg-red-700 transition-all duration-200 cursor-pointer"
                        >
                            Quit
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}

export default ConfirmExitPopup;
