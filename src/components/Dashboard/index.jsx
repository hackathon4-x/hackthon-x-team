import MetricCards from './MetricCards';
import AIInsightPanel from './AIInsightPanel';
import ChartsRow from './ChartsRow';
import CampaignsTable from './CampaignsTable';

export default function Dashboard({ onCreatorClick }) {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-0.5">Dashboard</h2>
        <p className="text-sm text-gray-400">Campaign overview · April 2026</p>
      </div>
      <MetricCards />
      <AIInsightPanel />
      <ChartsRow />
      <CampaignsTable onCreatorClick={onCreatorClick} />
    </div>
  );
}
