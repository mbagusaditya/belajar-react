import React from 'react';
import { Link } from 'react-router-dom';

interface CardProps {
  title?: string;
  link?: string;
  desc: React.ReactNode;
}

function Card({ title, link, desc }: CardProps) {
  return (
    <div className="flex flex-col justify-between h-full">
      {title && (
        <div className="flex justify-between items-center mb-2">
          <div className="text-lg text-gray-02">{title}</div>
          {link && (
            <Link to={link} className="text-xs text-gray-02">
              View All
            </Link>
          )}
        </div>
      )}
      <div className="bg-white rounded-lg px-6 py-5 shadow-xl flex-1">
        {desc}
      </div>
    </div>
  );
}

export default Card;
