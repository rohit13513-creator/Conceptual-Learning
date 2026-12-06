import React from 'react';

// A student's name that opens their profile card when tapped. It only announces the request; the app listens
// for it and shows the card, so leaderboards and the forum need no knowledge of how profiles work.
// `who` is the student's reference as sent by the server (students never receive each other's e-mail address);
// the teacher's own screens may pass an e-mail address instead.
export function ProfileLink({ who, name, className = '' }: { who?: string | null; name: string; className?: string }) {
  if (!who) return <>{name}</>;
  return (
    <button
      type="button"
      onClick={(e) => { e.stopPropagation(); window.dispatchEvent(new CustomEvent('open-student-profile', { detail: { who } })); }}
      className={`cursor-pointer hover:underline hover:text-cyan-400 text-left ${className}`}
      title={`View ${name}'s profile`}
    >
      {name}
    </button>
  );
}
