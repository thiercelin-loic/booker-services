<<<<<<< HEAD
export class CreateMessageDto {}
=======
export class MessageItemDto {
  sender: string;
  content: string;
  timestamp: Date;
}

export class CreateMessageDto {
  id: string;
  messages: MessageItemDto[];
}
>>>>>>> feat/messaging
