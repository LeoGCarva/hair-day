import { MainContent } from "./components/MainContent";
import { Sidebar } from "./components/Sidebar";
import { Layout } from "./Layout";

export function App() {
  return (
    <Layout>
      <Sidebar />
      <MainContent />
    </Layout>
  );
}
