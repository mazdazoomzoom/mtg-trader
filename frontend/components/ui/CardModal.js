'use client';

import { useState, useEffect } from 'react';
import CardImage from './CardImage';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export default function CardModal({ isOpen, onClose, cardId }) {
  const [cardData, setCardData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isOpen && cardId) {
      fetchCardData();
    }
  }, [isOpen, cardId]);

  const fetchCardData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/cards/${cardId}`);
      if (!response.ok) {
        throw new Error('Failed to fetch card data');
      }
      const data = await response.json();
      setCardData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatLegality = (status) => {
    const statusColors = {
      legal: 'bg-green-100 text-green-800',
      not_legal: 'bg-red-100 text-red-800',
      banned: 'bg-red-100 text-red-800',
      restricted: 'bg-yellow-100 text-yellow-800'
    };
    return statusColors[status] || 'bg-gray-100 text-gray-800';
  };

  const formatLegalityText = (status) => {
    return status.replace('_', ' ').toUpperCase();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-800">
            {loading ? 'Loading...' : cardData?.name || 'Card Details'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
          >
            ×
          </button>
        </div>

        {loading && (
          <div className="p-8">
            <div className="animate-pulse">
              <div className="flex gap-6">
                <div className="w-64 aspect-[5/7] bg-gray-300 rounded-lg"></div>
                <div className="flex-1 space-y-4">
                  <div className="h-8 bg-gray-300 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-full"></div>
                  <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                  <div className="h-4 bg-gray-200 rounded w-4/6"></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="p-8 text-center">
            <p className="text-red-600">Error: {error}</p>
            <button
              onClick={fetchCardData}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Retry
            </button>
          </div>
        )}

        {cardData && (
          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Card Image */}
              <div className="flex justify-center">
                <div className="w-64">
                  <CardImage card={cardData} />
                </div>
              </div>

              {/* Card Information */}
              <div className="space-y-6">
                {/* Basic Info */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">Card Information</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-600">Name:</span>
                      <span className="text-gray-800">{cardData.name}</span>
                    </div>
                    {cardData.mana_cost && (
                      <div className="flex justify-between">
                        <span className="font-medium text-gray-600">Mana Cost:</span>
                        <span className="text-gray-800">{cardData.mana_cost}</span>
                      </div>
                    )}
                    {cardData.cmc !== undefined && (
                      <div className="flex justify-between">
                        <span className="font-medium text-gray-600">CMC:</span>
                        <span className="text-gray-800">{cardData.cmc}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-600">Type:</span>
                      <span className="text-gray-800">{cardData.type_line}</span>
                    </div>
                    {cardData.power && cardData.toughness && (
                      <div className="flex justify-between">
                        <span className="font-medium text-gray-600">Power/Toughness:</span>
                        <span className="text-gray-800">{cardData.power}/{cardData.toughness}</span>
                      </div>
                    )}
                    {cardData.loyalty && (
                      <div className="flex justify-between">
                        <span className="font-medium text-gray-600">Loyalty:</span>
                        <span className="text-gray-800">{cardData.loyalty}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-600">Rarity:</span>
                      <span className="text-gray-800 capitalize">{cardData.rarity}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-600">Set:</span>
                      <span className="text-gray-800">{cardData.set_name} ({cardData.set})</span>
                    </div>
                    {cardData.collector_number && (
                      <div className="flex justify-between">
                        <span className="font-medium text-gray-600">Collector Number:</span>
                        <span className="text-gray-800">{cardData.collector_number}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Oracle Text */}
                {cardData.oracle_text && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Oracle Text</h3>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-700 whitespace-pre-line">
                        {cardData.oracle_text}
                      </p>
                    </div>
                  </div>
                )}

                {/* Flavor Text */}
                {cardData.flavor_text && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Flavor Text</h3>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600 italic">
                        "{cardData.flavor_text}"
                      </p>
                    </div>
                  </div>
                )}

                {/* Legalities */}
                {cardData.legalities && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Format Legality</h3>
                    <div className="grid grid-cols-2 gap-2">
                      {Object.entries(cardData.legalities).map(([format, status]) => (
                        <div key={format} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                          <span className="text-sm font-medium capitalize text-gray-700">
                            {format.replace('_', ' ')}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded-full font-medium ${formatLegality(status)}`}>
                            {formatLegalityText(status)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Prices */}
                {cardData.prices && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Prices</h3>
                    <div className="grid grid-cols-2 gap-2">
                      {Object.entries(cardData.prices).map(([priceType, price]) => (
                        price && (
                          <div key={priceType} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                            <span className="text-sm font-medium capitalize text-gray-700">
                              {priceType.replace('_', ' ')}
                            </span>
                            <span className="text-sm text-gray-800 font-semibold">
                              ${price}
                            </span>
                          </div>
                        )
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}