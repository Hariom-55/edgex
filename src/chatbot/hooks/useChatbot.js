import { useCallback, useEffect, useRef, useState } from 'react';
import { CHATBOT_CONFIG } from '../data/responses';
import { createInitialConversationState } from '../engine/conversationManager';
import { buildEnquiryResultState } from '../engine/flowController';
import { processUserTurn } from '../engine/responseEngine';
import { submitAdmissionEnquiry } from '../services/enquiryService';

export function useChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimised, setIsMinimised] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [state, setState] = useState(() => createInitialConversationState());

  const stateRef = useRef(state);
  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  const timerRef = useRef(null);

  const clearPendingTimer = useCallback(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => clearPendingTimer, [clearPendingTimer]);

  const openChat = useCallback(() => {
    setIsOpen(true);
    setIsMinimised(false);
    setHasUnread(false);
  }, []);

  const closeChat = useCallback(() => {
    clearPendingTimer();
    setIsTyping(false);
    setIsOpen(false);
    setIsMinimised(false);
  }, [clearPendingTimer]);

  const toggleMinimise = useCallback(() => {
    setIsMinimised((prev) => !prev);
  }, []);

  const toggleChat = useCallback(() => {
    if (!isOpen) {
      openChat();
    } else if (isMinimised) {
      setIsMinimised(false);
      setHasUnread(false);
    } else {
      closeChat();
    }
  }, [closeChat, isMinimised, isOpen, openChat]);

  const restartConversation = useCallback(() => {
    clearPendingTimer();
    setIsTyping(false);
    setInputValue('');
    setState(createInitialConversationState());
  }, [clearPendingTimer]);

  const sendMessage = useCallback(
    async (rawText = '', triggerMeta = null) => {
      if (stateRef.current.enquiry.submitting) return;

      const trimmed = String(rawText || '').trim();
      if (!trimmed && !triggerMeta?.action) {
        return;
      }

      if (triggerMeta?.action === 'restart') {
        restartConversation();
        return;
      }

      clearPendingTimer();
      setInputValue('');

      const turnResult = processUserTurn(stateRef.current, trimmed, triggerMeta);

      // Handle async admission submission transparently
      if (turnResult.requiresAsyncSubmit) {
        setState(turnResult.nextState);
        setIsTyping(true);
        const result = await submitAdmissionEnquiry(turnResult.nextState.enquiry.data);
        setIsTyping(false);
        setState((prev) => buildEnquiryResultState(prev, result));
        return;
      }

      const targetMessages = turnResult.nextState.messages;
      const lastMessage = targetMessages[targetMessages.length - 1];
      const userJustSpoke =
        targetMessages.length >= 2 &&
        targetMessages[targetMessages.length - 2]?.sender === 'user';

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // Show user bubble first with brief typing pulse before showing bot response
      if (!prefersReducedMotion && userJustSpoke && lastMessage?.sender === 'bot') {
        const intermediateState = {
          ...turnResult.nextState,
          messages: targetMessages.slice(0, -1),
          quickReplies: [],
        };
        setState(intermediateState);
        setIsTyping(true);

        timerRef.current = window.setTimeout(() => {
          setIsTyping(false);
          setState(turnResult.nextState);
          timerRef.current = null;
        }, CHATBOT_CONFIG.typingDelayMs);
      } else {
        setIsTyping(false);
        setState(turnResult.nextState);
      }
    },
    [clearPendingTimer, restartConversation]
  );

  return {
    isOpen,
    isMinimised,
    hasUnread,
    isTyping,
    inputValue,
    setInputValue,
    state,
    openChat,
    closeChat,
    toggleMinimise,
    toggleChat,
    restartConversation,
    sendMessage,
  };
}
