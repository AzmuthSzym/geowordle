import React from 'react';
import type { Hint } from '../types/game';

interface HintDisplayProps {
  hints: Hint[];
  onRevealHint: () => void;
  canRevealHint: boolean;
}

export const HintDisplay: React.FC<HintDisplayProps> = ({
  hints,
  onRevealHint,
  canRevealHint
}) => {
  const revealedHints = hints.filter(hint => hint.revealed);
  const nextHint = hints.find(hint => !hint.revealed);

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Hints</h3>
          <span className="text-sm text-gray-600">
            {revealedHints.length} / {hints.length} revealed
          </span>
        </div>

        {revealedHints.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>Make a guess to reveal your first hint!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {revealedHints.map((hint) => (
              <div key={hint.id} className="p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                <div className="font-medium text-blue-900">{hint.title}</div>
                <div className="text-blue-800">{hint.content}</div>
              </div>
            ))}
          </div>
        )}

        {nextHint && canRevealHint && (
          <div className="mt-4 pt-4 border-t">
            <button
              onClick={onRevealHint}
              className="w-full px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors"
            >
              Reveal Next Hint: {nextHint.title}
            </button>
          </div>
        )}

        {!canRevealHint && nextHint && (
          <div className="mt-4 pt-4 border-t">
            <div className="text-center text-gray-500 text-sm">
              Make another guess to unlock the next hint
            </div>
          </div>
        )}
      </div>
    </div>
  );
};