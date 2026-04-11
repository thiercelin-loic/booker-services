export class MessageItem {
  sender: string;
  content: string;
  timestamp: string;
}

export class Message {
  id: string;
  messages: MessageItem[];
}
