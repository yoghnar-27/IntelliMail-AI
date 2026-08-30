export interface NormalizedEmail {
  messageId: string;
  threadId: string;
  sender: {
    name: string;
    email: string;
  };
  recipients: {
    to: string[];
    cc?: string[];
    bcc?: string[];
  };
  subject: string;
  preview: string;
  body: string;
  timestamp: string;
  labels: string[];
  isRead: boolean;
  isStarred: boolean;
  attachments?: {
    filename: string;
    mimeType: string;
    size: number;
    attachmentId?: string;
  }[];
}

const parseSenderRecipient = (headerValue: string): { name: string; email: string } => {
  if (!headerValue) return { name: '', email: '' };
  const match = headerValue.match(/^(.*?)\s*<([^>]+)>$/);
  if (match) {
    return {
      name: match[1].replace(/^["']|["']$/g, '').trim() || match[2],
      email: match[2].trim(),
    };
  }
  return { name: headerValue, email: headerValue };
};

const parseEmailList = (headerValue: string): string[] => {
  if (!headerValue) return [];
  return headerValue.split(',').map((item) => item.trim());
};

const extractBodyFromPayload = (payload: any): string => {
  if (!payload) return '';
  
  if (payload.body && payload.body.data) {
    return Buffer.from(payload.body.data, 'base64').toString('utf8');
  }

  if (payload.parts && Array.isArray(payload.parts)) {
    // Try text/html first, then text/plain
    const htmlPart = payload.parts.find((p: any) => p.mimeType === 'text/html');
    if (htmlPart && htmlPart.body && htmlPart.body.data) {
      return Buffer.from(htmlPart.body.data, 'base64').toString('utf8');
    }

    const textPart = payload.parts.find((p: any) => p.mimeType === 'text/plain');
    if (textPart && textPart.body && textPart.body.data) {
      return Buffer.from(textPart.body.data, 'base64').toString('utf8');
    }

    // Recursive search in multipart
    for (const part of payload.parts) {
      const result = extractBodyFromPayload(part);
      if (result) return result;
    }
  }

  return '';
};

export const parseGmailMessage = (messageData: any): NormalizedEmail => {
  const headers = messageData.payload?.headers || [];
  const getHeader = (name: string) => {
    const found = headers.find((h: any) => h.name.toLowerCase() === name.toLowerCase());
    return found ? found.value : '';
  };

  const fromRaw = getHeader('From');
  const toRaw = getHeader('To');
  const ccRaw = getHeader('Cc');
  const bccRaw = getHeader('Bcc');
  const subject = getHeader('Subject') || '(No Subject)';
  const dateRaw = getHeader('Date');

  const sender = parseSenderRecipient(fromRaw);
  const labels: string[] = messageData.labelIds || [];
  
  const isRead = !labels.includes('UNREAD');
  const isStarred = labels.includes('STARRED');

  const body = extractBodyFromPayload(messageData.payload) || messageData.snippet || '';

  // Extract attachments metadata
  const attachments: { filename: string; mimeType: string; size: number; attachmentId?: string }[] = [];
  if (messageData.payload?.parts) {
    const collectAttachments = (parts: any[]) => {
      for (const part of parts) {
        if (part.filename && part.filename.length > 0) {
          attachments.push({
            filename: part.filename,
            mimeType: part.mimeType || 'application/octet-stream',
            size: part.body?.size || 0,
            attachmentId: part.body?.attachmentId,
          });
        }
        if (part.parts) {
          collectAttachments(part.parts);
        }
      }
    };
    collectAttachments(messageData.payload.parts);
  }

  return {
    messageId: messageData.id,
    threadId: messageData.threadId,
    sender,
    recipients: {
      to: parseEmailList(toRaw),
      cc: parseEmailList(ccRaw),
      bcc: parseEmailList(bccRaw),
    },
    subject,
    preview: messageData.snippet || body.substring(0, 150),
    body,
    timestamp: dateRaw ? new Date(dateRaw).toISOString() : new Date(parseInt(messageData.internalDate || Date.now())).toISOString(),
    labels,
    isRead,
    isStarred,
    attachments,
  };
};
