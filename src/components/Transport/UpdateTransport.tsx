import React, { useState, useEffect } from 'react';
import Loading from '../Loading';
import { useNavigate, useParams } from 'react-router-dom';

interface Transport {
  id: string;
  quantity: number;
  pump: string;
  rubberHose: string;
  waiting: string;
  transfer: string;
  vibrationAmount: string;
  driverNotes: string;
}

interface Pump {
  id: string;
  name: string;
}

const UpdateTransport: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [transport, setTransport] = useState<Transport | null>(null);
  const [pumps, setPumps] = useState<Pump[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();

  // טוען את הפרטים של הטרנספורט וה־pumps
  useEffect(() => {
    async function loadData() {
      try {
        const [transportRes, pumpsRes] = await Promise.all([
          fetch(`http://localhost:5000/transportsList/${id}`),
          fetch(`http://localhost:5000/pumps`)
        ]);
        if (!transportRes.ok || !pumpsRes.ok) throw new Error('Failed to load data');

        const transportData = await transportRes.json();
        const pumpsData = await pumpsRes.json();

        setTransport(transportData);
        setPumps(pumpsData);
      } catch (e: unknown) {
        if (e instanceof Error) {
          setError(e.message);
        } else {
          setError('Unknown error occurred');
        }
      }
    }

    loadData();
  }, [id]);

  const handleChange = (field: keyof Transport, value: string | number) => {
    if (!transport) return;
    setTransport({ ...transport, [field]: value });
  };

  const handleSave = async () => {
    if (!transport) return;
    setSaving(true);
    try {
      const res = await fetch(`http://localhost:5000/transportsList/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(transport),
      });

      if (!res.ok) throw new Error('Failed to save transport');
      navigate('/transport');
    } catch (e: unknown) {
        if (e instanceof Error) {
          setError(e.message);
        } else {
          setError('Unknown error occurred');
        }
    } finally {
      setSaving(false);
    }
  };

  if (!transport) return <Loading />;
  if (saving) return <Loading />;
  if (error) return <div className="text-red-500 text-center p-4">{error}</div>;

  return (
    <div className="max-w-md mx-auto p-4 bg-white shadow-md rounded-lg border border-gray-200 mt-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2 text-center">עדכון פרטי הובלה</h2>
  
      <div className="grid grid-cols-1 gap-3">
        <label className="flex flex-col text-sm">
          <span className="mb-1 text-gray-700">כמות בטון (במ"ק):</span>
          <input
            type="number"
            value={transport.quantity}
            onChange={(e) => handleChange('quantity', Number(e.target.value))}
            className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </label>
  
        <label className="flex flex-col text-sm">
          <span className="mb-1 text-gray-700">משאבה:</span>
          <select
            value={transport.pump}
            onChange={(e) => handleChange('pump', e.target.value)}
            className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">בחר משאבה</option>
            {pumps.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
  
        <label className="flex flex-col text-sm">
          <span className="mb-1 text-gray-700">אורך צינור גומי:</span>
          <input
            type="text"
            value={transport.rubberHose}
            onChange={(e) => handleChange('rubberHose', e.target.value)}
            className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </label>
  
        <label className="flex flex-col text-sm">
          <span className="mb-1 text-gray-700">זמן המתנה:</span>
          <input
            type="text"
            value={transport.waiting}
            onChange={(e) => handleChange('waiting', e.target.value)}
            className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </label>
  
        <label className="flex flex-col text-sm">
          <span className="mb-1 text-gray-700">זמן העברה:</span>
          <input
            type="text"
            value={transport.transfer}
            onChange={(e) => handleChange('transfer', e.target.value)}
            className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </label>
  
        <label className="flex flex-col text-sm">
          <span className="mb-1 text-gray-700">רטט:</span>
          <input
            type="text"
            value={transport.vibrationAmount}
            onChange={(e) => handleChange('vibrationAmount', e.target.value)}
            className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </label>
  
        <label className="flex flex-col text-sm">
          <span className="mb-1 text-gray-700">הערות לנהג:</span>
          <textarea
            value={transport.driverNotes}
            onChange={(e) => handleChange('driverNotes', e.target.value)}
            className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={2}
          />
        </label>
  
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition disabled:opacity-50"
        >
          {saving ? 'שומר...' : 'שמור שינויים'}
        </button>
      </div>
    </div>
  );
};

export default UpdateTransport;
