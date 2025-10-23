import React from 'react';

interface LoadImageProductGroupProps {
  imageUrl?: string;
  alt?: string;
  className?: string;
  visible?: boolean;
  onClose?: () => void;
  onSuccess?: () => Promise<void>;
  idEntidad?: string;
}

const LoadImageProductGroup: React.FC<LoadImageProductGroupProps> = ({ 
  imageUrl, 
  alt = "Imagen del grupo de producto",
  className = "w-16 h-16 object-cover rounded",
  visible = false,
  onClose,
  onSuccess,
  idEntidad
}) => {
  if (!imageUrl) {
    return (
      <div className={`${className} bg-gray-200 flex items-center justify-center`}>
        <span className="text-gray-400 text-xs">Sin imagen</span>
      </div>
    );
  }

  return (
    <img 
      src={imageUrl} 
      alt={alt}
      className={className}
      onError={(e) => {
        e.currentTarget.style.display = 'none';
        e.currentTarget.nextElementSibling?.classList.remove('hidden');
      }}
    />
  );
};

export default LoadImageProductGroup;
