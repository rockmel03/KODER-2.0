import { useState } from 'react';
import { Plus, MessageSquare, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useChat } from '@/contexts/ChatContext';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import CreateChatForm from './CreateChatForm';
import { cn } from '@/lib/utils';

const Sidebar = () => {
  const { chats, activeChat, selectChat } = useChat();
 
  const [isOpen, setIsOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile Menu Button */}
      <Button
        variant="ghost"
        size="sm"
        className="md:hidden fixed top-4 left-4 z-50"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        {isMobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </Button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="md:hidden fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          "fixed md:relative md:translate-x-0 z-50 h-full w-64 bg-sidebar-bg border-r transition-transform duration-200 ease-in-out",
          isMobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}
      >
        <div className="flex flex-col h-full p-4">
          {/* New Chat Button */}
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button className="w-full mb-4 transition-fast" size="sm">
                <Plus className="h-4 w-4 mr-2" />
                New Chat
              </Button>
            </DialogTrigger>
            <DialogContent>
              <CreateChatForm onSuccess={() => {
                setIsOpen(false);
                setIsMobileOpen(false);
              }} />
            </DialogContent>
          </Dialog>

          {/* Chat List */}
          <div className="flex-1 overflow-y-auto">
            <div className="space-y-2">
              {chats.map((chat) => (
                <Button
                  key={chat.id}
                  variant="ghost"
                  className={cn(
                    "w-full justify-start text-left p-3 h-auto transition-fast",
                    activeChat?.id === chat.id
                      ? "bg-sidebar-active text-white"
                      : "text-white hover:bg-sidebar-hover"
                  )}
                  onClick={() => {
                    selectChat(chat.id);
                    setIsMobileOpen(false);
                  }}
                >
                  <MessageSquare className="h-4 w-4 mr-2 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="truncate font-medium">{chat.title}</p>
                    {chat.description && (
                      <p className="text-xs text-muted-foreground truncate mt-1">
                        {chat.description}
                      </p>
                    )}
                  </div>
                </Button>
              ))}
            </div>
          </div>

          {chats.length === 0 && (
            <div className="text-center text-muted-foreground text-sm py-8">
              No chats yet. Create your first chat to get started!
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Sidebar;