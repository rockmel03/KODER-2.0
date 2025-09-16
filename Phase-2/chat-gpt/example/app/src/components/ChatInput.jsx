import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useChat } from '@/contexts/ChatContext';
import { Send, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const ChatInput = () => {
  const [message, setMessage] = useState('');
  const { sendMessage, loading, activeChat } = useChat();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim() || !activeChat) return;

    await sendMessage(message.trim());
    setMessage('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-4xl mx-auto p-4">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              activeChat
                ? "Type your message here... (Press Enter to send, Shift+Enter for new line)"
                : "Please select a chat to start messaging"
            }
            className="flex-1 min-h-[44px] max-h-32 resize-none transition-fast"
            disabled={!activeChat || loading}
            rows={1}
          />
          <Button
            type="submit"
            size="sm"
            disabled={!message.trim() || !activeChat || loading}
            className={cn(
              "self-end transition-fast",
              (!message.trim() || !activeChat) && "opacity-50"
            )}
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ChatInput;