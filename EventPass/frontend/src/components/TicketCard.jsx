import React from 'react';
import { Plus, Minus } from 'lucide-react';

export default function TicketCard({ title, price, validUntil, count, onIncrement, onDecrement }) {
    return (
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-center">
                <div>
                    <h3 className="text-lg font-bold text-gray-900">{title}</h3>
                    <p className="text-gray-500 text-sm">{price === 0 ? 'Grátis' : `R$ ${price.toFixed(2)}`}</p>
                    <p className="text-gray-400 text-xs mt-1">até {validUntil}</p>
                </div>

                <div className="flex items-center gap-3 border border-gray-200 rounded-md px-2 py-1">
                    <button
                        onClick={onDecrement}
                        disabled={count === 0}
                        className="p-1 text-gray-500 hover:text-green-600 disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                        <Minus size={16} />
                    </button>
                    <span className="font-semibold w-6 text-center">{count}</span>
                    <button
                        onClick={onIncrement}
                        className="p-1 text-gray-500 hover:text-green-600"
                    >
                        <Plus size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
}
