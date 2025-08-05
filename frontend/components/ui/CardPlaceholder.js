export default function CardPlaceholder({ cardName = "Unknown Card" }) {
  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex flex-col items-center justify-center text-gray-600 rounded-lg">
      <svg
        className="w-16 h-16 mb-4 opacity-50"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h14a2 2 0 012 2v12a4 4 0 01-4 4M7 21h10a4 4 0 004-4v-2M7 21V11M7 11L5.5 7.5M7 11l1.5-3.5M16 11L14.5 7.5M16 11l1.5-3.5"
        />
      </svg>
      <div className="text-center px-4">
        <div className="font-semibold text-sm mb-1">Magic Card</div>
        <div className="text-xs opacity-75 break-words line-clamp-2">
          {cardName}
        </div>
      </div>
      <div className="absolute bottom-2 left-2 right-2">
        <div className="h-2 bg-gray-400 rounded-full opacity-30 mb-1"></div>
        <div className="h-1 bg-gray-400 rounded-full opacity-20"></div>
      </div>
    </div>
  );
}