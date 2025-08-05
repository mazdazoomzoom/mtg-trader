'use client';

import { useState, useEffect } from 'react';
import { apiClient } from '@/lib/api';

export default function RandomCard() {
  const [card, setCard] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRandomCard = async () => {
      try {
        const response = await apiClient.request('/api/v1/cards/random');
        setCard(response);
      } catch (error) {
        setError(error);
        console.error('Error fetching random card:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRandomCard();
  }, []);

  const fetchNewCard = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.request('/api/v1/cards/random');
      setCard(response);
    } catch (error) {
      setError(error);
      console.error('Error fetching random card:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-gray-50 rounded-xl p-6 mb-6 h-96">
          <div className="flex flex-col md:flex-row gap-6 h-full animate-pulse">
            {/* Skeleton Image */}
            <div className="flex-shrink-0">
              <div className="w-48 h-64 bg-gray-300 rounded-lg mx-auto md:mx-0"></div>
            </div>

            {/* Skeleton Information */}
            <div className="flex-1 flex flex-col min-h-0">
              {/* Card Name Skeleton */}
              <div className="h-8 bg-gray-300 rounded mb-3 w-3/4"></div>

              {/* Rarity Skeleton */}
              <div className="flex items-center space-x-2 mb-3">
                <div className="h-4 bg-gray-300 rounded w-16"></div>
                <div className="h-6 bg-gray-300 rounded-full w-20"></div>
              </div>

              {/* Type Skeleton */}
              <div className="flex items-center mb-2">
                <div className="h-4 bg-gray-300 rounded w-12 mr-2"></div>
                <div className="h-4 bg-gray-300 rounded w-40"></div>
              </div>

              {/* Mana Cost Skeleton */}
              <div className="flex items-center mb-2">
                <div className="h-4 bg-gray-300 rounded w-20 mr-2"></div>
                <div className="h-4 bg-gray-300 rounded w-16"></div>
              </div>

              {/* Oracle Text Skeleton */}
              <div className="bg-white p-3 rounded-lg border flex-1">
                <div className="h-4 bg-gray-300 rounded w-20 mb-2"></div>
                <div className="space-y-2">
                  <div className="h-3 bg-gray-300 rounded w-full"></div>
                  <div className="h-3 bg-gray-300 rounded w-5/6"></div>
                  <div className="h-3 bg-gray-300 rounded w-4/5"></div>
                  <div className="h-3 bg-gray-300 rounded w-3/4"></div>
                </div>
              </div>

              {/* Set Name Skeleton */}
              <div className="flex items-center mt-2">
                <div className="h-3 bg-gray-300 rounded w-8 mr-2"></div>
                <div className="h-3 bg-gray-300 rounded w-32"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <div className="bg-gray-300 h-12 w-48 rounded-lg mx-auto animate-pulse"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <div className="text-red-500 mb-4">⚠️ Error fetching random card</div>
        <button
          onClick={fetchNewCard}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!card || Object.keys(card).length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600 mb-4">No card data available</p>
        <button
          onClick={fetchNewCard}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Load Card
        </button>
      </div>
    );
  }

  const rarityColors = {
    common: 'bg-gray-100 text-gray-800',
    uncommon: 'bg-green-100 text-green-800',
    rare: 'bg-yellow-100 text-yellow-800',
    mythic: 'bg-purple-100 text-purple-800',
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-gray-50 rounded-xl p-6 mb-6 h-96">
        <div className="flex flex-col md:flex-row gap-6 h-full">
          {/* Card Image */}
          {card.image_uris?.normal && (
            <div className="flex-shrink-0">
              <img
                src={card.image_uris.normal}
                alt={card.name}
                className="w-48 h-64 object-cover rounded-lg shadow-lg hover:shadow-xl transition-shadow mx-auto md:mx-0"
              />
            </div>
          )}

          {/* Card Information */}
          <div className="flex-1 flex flex-col min-h-0">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              {card.name}
            </h3>

            <div className="flex items-center space-x-2 mb-3">
              <span className="text-gray-600 font-medium">Rarity:</span>
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${
                  rarityColors[card.rarity] || 'bg-gray-100 text-gray-800'
                }`}
              >
                {card.rarity}
              </span>
            </div>

            {card.type_line && (
              <div className="mb-2">
                <span className="text-gray-600 font-medium">Type: </span>
                <span className="text-gray-900">{card.type_line}</span>
              </div>
            )}

            {card.mana_cost && (
              <div className="mb-2">
                <span className="text-gray-600 font-medium">Mana Cost: </span>
                <span className="text-gray-900 font-mono text-lg">
                  {card.mana_cost}
                </span>
              </div>
            )}

            {card.power && card.toughness && (
              <div className="mb-3">
                <span className="text-gray-600 font-medium">
                  Power/Toughness:{' '}
                </span>
                <span className="text-gray-900 font-bold">
                  {card.power}/{card.toughness}
                </span>
              </div>
            )}

            {card.oracle_text && (
              <div className="bg-white p-3 rounded-lg border flex-1 overflow-y-auto">
                <span className="text-gray-600 font-medium block mb-1">
                  Oracle Text:
                </span>
                <p className="text-sm text-gray-800 leading-relaxed">
                  {card.oracle_text}
                </p>
              </div>
            )}

            {card.set_name && (
              <div className="text-sm text-gray-500 mt-2">
                <span className="font-medium">Set: </span>
                {card.set_name}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="text-center">
        <button
          onClick={fetchNewCard}
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-md hover:shadow-lg"
        >
          🎲 Draw Another Card
        </button>
      </div>
    </div>
  );
}
