import { useCallback, useState } from 'react';
import { EDITIONS, EditionId } from './data/editions';
import { SnowCanvas } from './components/SnowCanvas';
import { EditionLauncher } from './components/EditionLauncher';
import { SubscribeGate } from './components/SubscribeGate';
import { EditionWorkspace } from './components/EditionWorkspace';
import { BackgroundMusic } from './components/BackgroundMusic';
import { downloadStandaloneHtml } from './utils/exportStandaloneHtml';

const STORAGE_PREFIX = 'xcheats_verified_';

export default function App() {
  const [selectedEdition, setSelectedEdition] = useState<EditionId | null>(null);
  const [pendingGateEdition, setPendingGateEdition] = useState<EditionId | null>(null);

  const isVerified = useCallback((id: EditionId) => {
    try {
      return window.sessionStorage.getItem(`${STORAGE_PREFIX}${id}`) === 'true';
    } catch {
      return false;
    }
  }, []);

  const markVerified = useCallback((id: EditionId) => {
    try {
      window.sessionStorage.setItem(`${STORAGE_PREFIX}${id}`, 'true');
    } catch {
      // Ignore storage restriction errors
    }
  }, []);

  const handleSelectEdition = useCallback(
    (id: EditionId) => {
      if (isVerified(id)) {
        setSelectedEdition(id);
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        setPendingGateEdition(id);
      }
    },
    [isVerified]
  );

  const handleGateComplete = useCallback(() => {
    if (!pendingGateEdition) return;
    markVerified(pendingGateEdition);
    setSelectedEdition(pendingGateEdition);
    setPendingGateEdition(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pendingGateEdition, markVerified]);

  const handleSwitchEdition = useCallback(() => {
    setSelectedEdition(null);
    setPendingGateEdition(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div className="relative min-h-screen bg-[#04091a] text-slate-100">
      <SnowCanvas />
      <BackgroundMusic />

      {selectedEdition ? (
        <EditionWorkspace
          edition={EDITIONS[selectedEdition]}
          onSwitchEdition={handleSwitchEdition}
          onDownloadHtml={downloadStandaloneHtml}
        />
      ) : (
        <EditionLauncher
          onSelectEdition={handleSelectEdition}
          onDownloadHtml={downloadStandaloneHtml}
        />
      )}

      {pendingGateEdition && (
        <SubscribeGate
          edition={EDITIONS[pendingGateEdition]}
          onComplete={handleGateComplete}
          onBack={() => setPendingGateEdition(null)}
        />
      )}
    </div>
  );
}
