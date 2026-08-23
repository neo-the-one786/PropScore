import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Video, Phone, MoreVertical, Plus, Camera, Mic, Send, IndianRupee } from 'lucide-react';
import { conversations, type Message } from '../data/messages';
import { getUserById } from '../data/users';
import { useApp } from '../context/AppContext';
import { Avatar, Badge, Button, Modal } from '../components/ui';
import { AppLayout } from '../components/Navigation';

// ─── CHAT LIST ───
export const ChatListPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useApp();
  
  const userConvos = conversations.filter(c => c.participants.includes(user?.id || 'akshat'));

  return (
    <AppLayout>
      <div className="px-4 md:px-6 pt-4 animate-fadeIn">
        <h1 className="text-xl font-bold text-text-primary mb-4">Messages</h1>
        
        <div className="space-y-2">
          {userConvos.map(conv => {
            const otherId = conv.participants.find(p => p !== (user?.id || 'akshat')) || '';
            const other = getUserById(otherId);
            if (!other) return null;
            
            return (
              <button
                key={conv.id}
                onClick={() => navigate(`/tenant/messages/${conv.id}`)}
                className="w-full flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer text-left"
              >
                <Avatar initials={other.initials} role={other.role} size="md" online={other.online} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-text-primary">{other.name}</p>
                    <span className="text-xs text-text-muted">{conv.lastMessageTime}</span>
                  </div>
                  <p className="text-sm text-text-secondary truncate mt-0.5">{conv.lastMessage}</p>
                </div>
                {conv.unreadCount > 0 && (
                  <span className="w-5 h-5 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center flex-shrink-0">
                    {conv.unreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
};

// ─── CHAT DETAIL ───
export const ChatDetailPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, showToast } = useApp();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const [localMessages, setLocalMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [showPayment, setShowPayment] = useState(false);
  const [showCallModal, setShowCallModal] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [paymentDone, setPaymentDone] = useState(false);
  
  const conversation = conversations.find(c => c.id === id);
  
  useEffect(() => {
    if (conversation) setLocalMessages([...conversation.messages]);
  }, [id]);
  
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [localMessages]);
  
  if (!conversation) {
    return <div className="min-h-screen flex items-center justify-center"><p>Chat not found</p></div>;
  }
  
  const currentUserId = user?.id || 'akshat';
  const otherId = conversation.participants.find(p => p !== currentUserId) || '';
  const other = getUserById(otherId);
  
  const handleSend = () => {
    if (!inputText.trim()) return;
    const newMsg: Message = {
      id: `m-${Date.now()}`,
      senderId: currentUserId,
      receiverId: otherId,
      text: inputText,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }),
      read: true,
      type: 'text',
    };
    setLocalMessages(prev => [...prev, newMsg]);
    setInputText('');
    
    // Simulate reply
    setTimeout(() => {
      const reply: Message = {
        id: `m-${Date.now() + 1}`,
        senderId: otherId,
        receiverId: currentUserId,
        text: 'Thank you for your message! I\'ll get back to you shortly.',
        timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }),
        read: true,
        type: 'text',
      };
      setLocalMessages(prev => [...prev, reply]);
    }, 1500);
  };

  const handlePayment = () => {
    setPaymentProcessing(true);
    setTimeout(() => {
      setPaymentProcessing(false);
      setPaymentDone(true);
      showToast('Payment successful!');
      setTimeout(() => { setShowPayment(false); setPaymentDone(false); }, 2000);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-surface-secondary flex flex-col">
      {/* Header */}
      <header className="bg-white px-4 py-3 flex items-center gap-3 sticky top-0 z-30">
        <button onClick={() => navigate(-1)} className="p-1 cursor-pointer hover:bg-surface-tertiary rounded-full">
          <ArrowLeft size={22} className="text-text-primary" />
        </button>
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
          {other?.initials || 'U'}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-text-primary text-base leading-tight truncate">{other?.name}</p>
          <div className="flex items-center gap-1 mt-0.5">
            <span className="flex items-center gap-1 text-[10px] font-bold text-success">
              <span className="w-1.5 h-1.5 bg-success rounded-full" /> Online
            </span>
          </div>
          <div className="mt-0.5">
            <span className="inline-block px-2 py-0.5 rounded text-[9px] font-bold bg-primary/10 text-primary uppercase">
              {other?.role === 'proprietor' ? 'Proprietor' : other?.role === 'agent' ? 'Agent' : 'Tenant'}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setShowVideoModal(true)} className="w-9 h-9 flex items-center justify-center rounded-xl bg-primary/5 text-primary hover:bg-primary/10 transition-colors cursor-pointer">
            <Video size={18} />
          </button>
          <button onClick={() => setShowCallModal(true)} className="w-9 h-9 flex items-center justify-center rounded-xl bg-primary/5 text-primary hover:bg-primary/10 transition-colors cursor-pointer">
            <Phone size={18} />
          </button>
          <button className="w-9 h-9 flex items-center justify-center rounded-xl bg-primary/5 text-primary hover:bg-primary/10 transition-colors cursor-pointer">
            <MoreVertical size={18} />
          </button>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        <div className="flex justify-center">
          <span className="px-3 py-1 bg-primary/5 rounded-lg text-[10px] font-bold text-primary">Today</span>
        </div>
        
        {localMessages.map(msg => {
          const isSent = msg.senderId === currentUserId;
          
          if (msg.type === 'payment') {
            return (
              <div key={msg.id} className={`flex ${isSent ? 'justify-end' : 'justify-start'}`}>
                <button
                  onClick={() => setShowPayment(true)}
                  className="bg-primary/5 rounded-2xl p-4 max-w-[280px] cursor-pointer text-left border border-primary/10"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center bg-white/50">
                      <IndianRupee size={18} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-xl font-bold text-text-primary">₹ {(msg.paymentAmount || 0).toLocaleString('en-IN')}</p>
                      <p className="text-[10px] text-text-secondary mt-0.5 leading-tight">{msg.paymentDescription}</p>
                    </div>
                  </div>
                  <div className="mt-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${msg.paymentStatus === 'paid' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>
                      {msg.paymentStatus === 'paid' ? 'Paid' : 'Pending'}
                    </span>
                  </div>
                  <div className="flex items-center justify-end gap-1 mt-1">
                    <span className="text-[10px] text-primary/70">{msg.timestamp}</span>
                    {isSent && <span className="text-primary text-[10px] font-bold">✓✓</span>}
                  </div>
                </button>
              </div>
            );
          }
          
          if (msg.type === 'system') {
            return (
              <div key={msg.id} className="flex justify-center">
                <span className="px-4 py-2 bg-primary/5 rounded-full text-[10px] text-primary font-bold">{msg.text}</span>
              </div>
            );
          }
          
          return (
            <div key={msg.id} className={`flex ${isSent ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[75%] px-4 py-3 rounded-2xl ${
                isSent
                  ? 'bg-primary/10 text-text-primary rounded-br-sm'
                  : 'bg-surface-secondary text-text-primary rounded-bl-sm border border-border/30'
              }`}>
                <p className="text-sm font-medium leading-relaxed">{msg.text}</p>
                <div className={`flex items-center justify-end gap-1 mt-1`}>
                  <span className={`text-[10px] font-medium ${isSent ? 'text-primary/70' : 'text-text-muted'}`}>{msg.timestamp}</span>
                  {isSent && <span className="text-primary text-[10px] font-bold">✓✓</span>}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Composer */}
      <div className="bg-white px-4 py-3 safe-area-bottom">
        <div className="flex items-center gap-3 max-w-4xl mx-auto">
          <button className="w-8 h-8 rounded-full border border-primary text-primary flex items-center justify-center cursor-pointer hover:bg-primary/5 transition-colors flex-shrink-0">
            <Plus size={16} strokeWidth={2} />
          </button>
          <button className="w-8 h-8 rounded-full border border-primary text-primary flex items-center justify-center cursor-pointer hover:bg-primary/5 transition-colors flex-shrink-0">
            <Camera size={16} strokeWidth={2} />
          </button>
          
          <div className="flex-1 relative flex items-center bg-white border border-border/50 rounded-full shadow-sm overflow-hidden p-1">
            <input
              type="text"
              placeholder="Type a message..."
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              className="flex-1 pl-4 pr-10 py-2 bg-transparent text-sm focus:outline-none"
            />
            <button onClick={() => setShowPayment(true)} className="absolute right-3 w-8 h-8 rounded-full text-primary flex items-center justify-center cursor-pointer hover:bg-primary/10 transition-colors">
              <IndianRupee size={16} strokeWidth={2.5} />
            </button>
          </div>
          
          {inputText.trim() ? (
            <button onClick={handleSend} className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center cursor-pointer hover:bg-primary-dark transition-colors flex-shrink-0">
              <Send size={18} className="-ml-0.5 mt-0.5" />
            </button>
          ) : (
            <button className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center cursor-pointer hover:bg-primary-dark transition-colors flex-shrink-0 shadow-sm shadow-primary/30">
              <Mic size={18} strokeWidth={2} />
            </button>
          )}
        </div>
      </div>

      {/* Payment Modal */}
      <Modal isOpen={showPayment} onClose={() => { setShowPayment(false); setPaymentDone(false); setPaymentProcessing(false); }} title={paymentDone ? undefined : 'Payment Details'}>
        {paymentDone ? (
          <div className="text-center py-6 animate-scaleIn">
            <div className="w-16 h-16 bg-success-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">✓</span>
            </div>
            <h3 className="text-xl font-bold text-success">Payment Successful!</h3>
            <p className="text-sm text-text-secondary mt-2">₹50,000 rent payment processed</p>
          </div>
        ) : paymentProcessing ? (
          <div className="text-center py-8 animate-fadeIn">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="font-semibold text-text-primary">Processing Payment...</p>
            <p className="text-sm text-text-secondary mt-1">Please wait</p>
          </div>
        ) : (
          <div>
            <div className="bg-surface-secondary rounded-xl p-4 mb-4">
              <p className="text-sm text-text-muted">Amount</p>
              <p className="text-3xl font-bold text-text-primary">₹50,000</p>
              <p className="text-sm text-text-secondary mt-1">Rent payment for May 2025</p>
            </div>
            <div className="space-y-3 mb-6 text-sm">
              <div className="flex justify-between"><span className="text-text-muted">To</span><span className="font-medium">{other?.name}</span></div>
              <div className="flex justify-between"><span className="text-text-muted">Property</span><span className="font-medium">2 BHK Apartment, Patia</span></div>
              <div className="flex justify-between"><span className="text-text-muted">Due Date</span><span className="font-medium">1 Jun 2025</span></div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" fullWidth onClick={() => { showToast('Receipt downloaded', 'info'); }}>View Receipt</Button>
              <Button fullWidth onClick={handlePayment}>Pay Now</Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Call Modal */}
      <Modal isOpen={showCallModal} onClose={() => setShowCallModal(false)} title="Voice Call">
        <div className="text-center py-4">
          <Avatar initials={other?.initials || 'U'} role={other?.role} size="lg" className="mx-auto" />
          <p className="font-bold text-lg mt-3">{other?.name}</p>
          <p className="text-sm text-text-muted mt-1">Calling...</p>
          <div className="flex gap-3 mt-6">
            <Button variant="danger" fullWidth onClick={() => setShowCallModal(false)}>End Call</Button>
          </div>
        </div>
      </Modal>

      {/* Video Modal */}
      <Modal isOpen={showVideoModal} onClose={() => setShowVideoModal(false)} title="Video Call">
        <div className="text-center py-4">
          <div className="w-full h-48 bg-navy rounded-xl flex items-center justify-center mb-4">
            <Avatar initials={other?.initials || 'U'} role={other?.role} size="xl" className="mx-auto" />
          </div>
          <p className="font-bold text-lg">{other?.name}</p>
          <p className="text-sm text-text-muted mt-1">Connecting...</p>
          <div className="flex gap-3 mt-4">
            <Button variant="danger" fullWidth onClick={() => setShowVideoModal(false)}>End Call</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
