/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { User as UserIcon } from 'lucide-react';
import { getAssetUrl } from '../utils';

interface UserAvatarProps {
  avatarUrl?: string;
  name?: string;
  className?: string; // custom classes like dimensions "w-8 h-8"
}

export default function UserAvatar({ avatarUrl, name, className = "w-8 h-8" }: UserAvatarProps) {
  const [hasError, setHasError] = React.useState(false);

  // Determine if we should show the exact custom grey placeholder silhouette
  const isPlaceholder = !avatarUrl || avatarUrl === 'aragorn-avatar-main' || avatarUrl === 'aragorn_avatar' || hasError;

  if (isPlaceholder) {
    return (
      <div className={`rounded-full overflow-hidden flex items-center justify-center bg-[#cccccc] ${className}`}>
        {/* A beautiful, precise replica of the user-provided circular silhouette */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <rect fill="#cccccc" width="24" height="24" rx="12" />
          <circle cx="12" cy="9.8" r="3.7" fill="#ffffff" />
          <path
            d="M12 15.2c-3.4 0-6.3 1.9-7.3 4.6C6.1 21.9 8.9 23 12 23s5.9-1.1 7.3-3.2c-1-2.7-3.9-4.6-7.3-4.6z"
            fill="#ffffff"
          />
        </svg>
      </div>
    );
  }

  const resolvedUrl = getAssetUrl(avatarUrl);

  return (
    <img
      src={resolvedUrl}
      alt={name || "User Avatar"}
      onError={() => {
        console.warn(`Failed to load avatar image: ${resolvedUrl}. Falling back to default silhouette.`);
        setHasError(true);
      }}
      className={`rounded-full object-cover ${className}`}
      referrerPolicy="no-referrer"
    />
  );
}
