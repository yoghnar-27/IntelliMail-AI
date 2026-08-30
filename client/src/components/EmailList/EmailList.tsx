import React from 'react';
import { EmailRow } from '../EmailRow/EmailRow';
import { EmailListSkeleton } from '../LoadingSkeleton/LoadingSkeleton';
import { EmptyState } from '../EmptyState/EmptyState';
import { Email } from '../../types';

interface EmailListProps {
  emails: Email[];
  selectedEmail: Email | null;
  isLoading: boolean;
  onSelectEmail: (email: Email) => void;
  onToggleStar: (e: React.MouseEvent, messageId: string) => void;
}

export const EmailList: React.FC<EmailListProps> = ({
  emails,
  selectedEmail,
  isLoading,
  onSelectEmail,
  onToggleStar,
}) => {
  if (isLoading) {
    return <EmailListSkeleton />;
  }

  if (!emails || emails.length === 0) {
    return <EmptyState title="No emails found" description="There are no emails in this mailbox view." />;
  }

  return (
    <div className="space-y-2 p-3 overflow-y-auto max-h-[calc(100vh-4rem)]">
      {emails.map((email) => (
        <EmailRow
          key={email.messageId}
          email={email}
          isSelected={selectedEmail?.messageId === email.messageId}
          onSelect={onSelectEmail}
          onToggleStar={onToggleStar}
        />
      ))}
    </div>
  );
};
