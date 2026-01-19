import React from "react";

export interface TagBadgeProps {
  tag: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export const TagBadge: React.FC<TagBadgeProps> = ({ tag, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-md bg-slate-700 text-slate-200 hover:bg-slate-600 transition-colors"
    >
      {tag}
    </button>
  );
};
