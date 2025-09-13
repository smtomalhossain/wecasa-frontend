import React from 'react';

const BookingButton = () => {
    return (
        <div className="fixed bottom-0 py-4 rounded-t-4xl lg:rounded-none bg-white shadow-2xl shadow-black w-full px-4 z-40">
            <div className="max-w-full mx-auto">
                <div className="relative">

                    <div className="flex items-center lg:ml-140 ml-0 lg:justify-start justify-between">

                        <div className='flex flex-col lg:hidden'>
                            <h4 className='font-bold text-[13px] text-black'>13,45 €/h</h4>
                            <span className='flex gap-1 items-center'>
                                <p className='font-bold text-[13px] text-black'>26,90 €/h </p>
                                <p> avant crédit dimpôt</p>
                            </span>
                        </div>
                        <button

                            className="w-f[40px]  cursor-pointer sm:w-auto rounded-full bg-gradient-to-r from-[#ea6743] to-[#fe80b6] text-white font-bold px-8 py-3 transition hover:from-[#fe80b6] hover:to-[#ea6743]"
                        >
                            C’est parti !
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingButton;
