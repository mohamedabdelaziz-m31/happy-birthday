"use client";

import { useCallback, useRef, useState } from "react";
import { useAssetPreloader } from "@/features/celebration/hooks/useAssetPreloader";
import { useCelebrationTimeline } from "@/features/celebration/hooks/useCelebrationTimeline";
import { useMessagesPolling } from "@/features/celebration/hooks/useMessagesPolling";
import { findNonOverlappingPosition } from "@/features/celebration/utils/positioning";
import type { GuestMessage, SiteSettings } from "@/shared/types/domain";
import { BackgroundMusic } from "./BackgroundMusic";
import { BirthdayEnvelopeCard } from "./BirthdayEnvelopeCard";
import { CakeLoader } from "./CakeLoader";
import { Decorations } from "./Decorations";
import { EnvelopeLetter } from "./EnvelopeLetter";
import { FloatingBalloons } from "./FloatingBalloons";
import { FloatingMessages } from "./FloatingMessages";
import { HeroSection } from "./HeroSection";
import { MessageModal } from "./MessageModal";

interface CelebrationViewProps {
  initialSettings: SiteSettings;
  initialMessages: GuestMessage[];
}

export function CelebrationView({ initialSettings, initialMessages }: CelebrationViewProps) {
  const { messages, addMessage } = useMessagesPolling(initialMessages);
  const [loaderDone, setLoaderDone] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const msgsContainerRef = useRef<HTMLDivElement | null>(null);

  const { isReady: assetsReady } = useAssetPreloader(initialSettings, audioRef);
  const stage = useCelebrationTimeline(loaderDone);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  const handleCreateMessage = async (author: string, rawText: string) => {
    const position = findNonOverlappingPosition(msgsContainerRef.current, []);
    await addMessage({ ...position, author, rawText });

    setTimeout(() => {
      msgsContainerRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }, 100);
  };

  return (
    <>
      <BackgroundMusic audioRef={audioRef} showControl={loaderDone} />

      {!loaderDone && (
        <CakeLoader
          birthdayTitle={initialSettings.birthday_title}
          recipientName={initialSettings.recipient_name}
          assetsReady={assetsReady}
          onComplete={handleLoaderComplete}
        />
      )}

      {loaderDone && (
        <>
          <div id="wrapper" style={{ display: "block" }} data-celebration-stage={stage}>
            <div
              className={`flag__birthday ${
                stage >= 1 ? "timeline-stage-active" : "timeline-stage-hidden"
              }`}
            >
              <img alt="" className="flag__left" src="/images/flag.png" width={350} />
              <img alt="" className="flag__right" src="/images/flag.png" width={350} />
            </div>

            <FloatingBalloons active={stage >= 6} />

            <div className="content">
              <HeroSection
                birthdayDate={initialSettings.birthday_date}
                stage={stage}
                onOpenMessageModal={() => setIsModalOpen(true)}
              />
              <BirthdayEnvelopeCard settings={initialSettings} stage={stage} />
            </div>

            <Decorations visible={stage >= 1} />
            <EnvelopeLetter
              content={initialSettings.small_letter_content}
              author={initialSettings.small_letter_author}
              visible={stage >= 6}
            />
          </div>

          <div
            style={{
              display: "block",
              marginTop: "120px",
              padding: "40px",
              position: "relative",
              minHeight: "420px",
            }}
          >
            <div
              ref={msgsContainerRef}
              id="msgs"
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                pointerEvents: "none",
              }}
            >
              <FloatingMessages messages={messages} />
            </div>
          </div>
        </>
      )}

      <MessageModal
        isOpen={isModalOpen}
        recipientName={initialSettings.recipient_name}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateMessage}
      />
    </>
  );
}
