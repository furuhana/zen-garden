import Layout from './components/Layout/Layout.tsx';
import GalleryView from './components/Gallery/GalleryView.tsx';
import MindMapView from './components/MindMap/MindMapView.tsx';
import { useZenStore } from './store/useZenStore.ts';

import EditorPanel from './components/Editor/EditorPanel.tsx';

function App() {
  const mode = useZenStore(s => s.mode);

  return (
    <Layout>
      {mode === 'gallery' ? <GalleryView /> : <MindMapView />}
      <EditorPanel />
    </Layout>
  )
}

export default App
