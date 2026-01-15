import React from 'react';

const SystemDocs: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
        <div className="border-b border-industrial-700 pb-4">
            <h1 className="text-3xl font-bold text-white">System Architecture & Schema</h1>
            <p className="text-industrial-400 mt-2">Design documentation for PumpFlow AI 360 Enterprise Scaling.</p>
        </div>

        {/* Architecture Section */}
        <section>
            <h2 className="text-xl font-semibold text-brand-cyan mb-4">Cloud Architecture (Google Cloud Platform)</h2>
            <div className="bg-industrial-800 p-6 rounded-xl border border-industrial-700">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                    {/* Edge */}
                    <div className="bg-industrial-900 p-4 rounded border border-industrial-600">
                        <h3 className="font-bold text-white mb-2">Edge / PLC Level</h3>
                        <p className="text-xs text-industrial-400">Siemens S7-1500</p>
                        <p className="text-xs text-industrial-400">Vibration Sensors (IO-Link)</p>
                        <div className="my-2 text-brand-blue">↓ MQTT / OPC-UA</div>
                        <div className="text-xs font-mono bg-industrial-950 p-1">Cloud IoT Core Gateway</div>
                    </div>

                    {/* Processing */}
                    <div className="bg-industrial-900 p-4 rounded border border-industrial-600">
                        <h3 className="font-bold text-white mb-2">Ingestion & Processing</h3>
                        <div className="text-xs font-mono bg-industrial-950 p-1 mb-2">Cloud Pub/Sub</div>
                        <div className="my-2 text-brand-blue">↓</div>
                        <div className="text-xs font-mono bg-industrial-950 p-1">Cloud Dataflow (ETL)</div>
                         <div className="my-2 text-brand-blue">↓</div>
                        <div className="text-xs font-mono bg-industrial-950 p-1">Vertex AI (Model Inference)</div>
                    </div>

                    {/* Storage & App */}
                    <div className="bg-industrial-900 p-4 rounded border border-industrial-600">
                        <h3 className="font-bold text-white mb-2">Storage & App</h3>
                        <div className="text-xs font-mono bg-industrial-950 p-1 mb-2">BigQuery (Time-series)</div>
                        <div className="text-xs font-mono bg-industrial-950 p-1 mb-2">Cloud SQL (Relational)</div>
                        <div className="my-2 text-brand-blue">↓ REST / GraphQL</div>
                        <div className="text-xs font-mono bg-industrial-950 p-1">React App (App Engine)</div>
                    </div>
                </div>
            </div>
        </section>

        {/* Schema Section */}
        <section>
            <h2 className="text-xl font-semibold text-brand-cyan mb-4">Relational Database Schema (PostgreSQL/Cloud SQL)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Tables */}
                <div className="bg-industrial-800 p-6 rounded-xl border border-industrial-700 font-mono text-sm">
                    <h3 className="text-white border-b border-industrial-600 pb-2 mb-4">Table: production_stations</h3>
                    <ul className="space-y-2 text-industrial-300">
                        <li><span className="text-brand-blue">station_id</span> (PK): VARCHAR(10)</li>
                        <li>station_name: VARCHAR(50)</li>
                        <li>location_code: VARCHAR(20)</li>
                        <li>status: ENUM('active', 'maintenance')</li>
                    </ul>
                </div>

                <div className="bg-industrial-800 p-6 rounded-xl border border-industrial-700 font-mono text-sm">
                    <h3 className="text-white border-b border-industrial-600 pb-2 mb-4">Table: pumps</h3>
                    <ul className="space-y-2 text-industrial-300">
                        <li><span className="text-brand-blue">part_uid</span> (PK): VARCHAR(50) [Laser ID]</li>
                        <li>model_type: VARCHAR(50)</li>
                        <li>manufactured_at: TIMESTAMP</li>
                        <li>current_status: VARCHAR(20)</li>
                    </ul>
                </div>

                <div className="bg-industrial-800 p-6 rounded-xl border border-industrial-700 font-mono text-sm">
                     <h3 className="text-white border-b border-industrial-600 pb-2 mb-4">Table: test_results</h3>
                    <ul className="space-y-2 text-industrial-300">
                        <li><span className="text-brand-blue">result_id</span> (PK): UUID</li>
                        <li><span className="text-purple-400">fk_part_uid</span>: VARCHAR(50)</li>
                        <li><span className="text-purple-400">fk_station_id</span>: VARCHAR(10)</li>
                        <li>test_type: VARCHAR(20) ('HYDRO', 'BALANCE')</li>
                        <li>passed: BOOLEAN</li>
                        <li>json_payload: JSONB (Curve Data)</li>
                    </ul>
                </div>

                <div className="bg-industrial-800 p-6 rounded-xl border border-industrial-700 font-mono text-sm">
                     <h3 className="text-white border-b border-industrial-600 pb-2 mb-4">Table: sensor_metrics</h3>
                    <ul className="space-y-2 text-industrial-300">
                        <li><span className="text-brand-blue">metric_id</span> (PK): BIGINT</li>
                        <li><span className="text-purple-400">fk_station_id</span>: VARCHAR(10)</li>
                        <li>metric_name: VARCHAR(50) ('vibration_x', 'temp')</li>
                        <li>value: DOUBLE PRECISION</li>
                        <li>timestamp: TIMESTAMP</li>
                    </ul>
                </div>
            </div>
        </section>
    </div>
  );
};

export default SystemDocs;
