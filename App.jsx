import { useState, useEffect, useMemo } from 'react'
import './index.css'

const DEFAULT_MATERIALS = [
  // Fasteners
  { id: 1, name: 'M8 Hex Nut', stock: 540, unit: 'pcs', category: 'Fasteners', isMissing: false },
  { id: 2, name: 'M8x40 Steel Bolt', stock: 320, unit: 'pcs', category: 'Fasteners', isMissing: false },
  { id: 3, name: 'M6 Washer', stock: 1200, unit: 'pcs', category: 'Fasteners', isMissing: false },
  { id: 4, name: 'Self-tapping Screw 4x30', stock: 2500, unit: 'pcs', category: 'Fasteners', isMissing: false },
  { id: 5, name: 'Stainless Steel Rivet 5mm', stock: 800, unit: 'pcs', category: 'Fasteners', isMissing: false },
  { id: 6, name: 'Concrete Anchor M12', stock: 150, unit: 'pcs', category: 'Fasteners', isMissing: false },
  { id: 7, name: 'Wing Nut M10', stock: 200, unit: 'pcs', category: 'Fasteners', isMissing: false },
  { id: 43, name: 'Bearing 608RS', stock: 400, unit: 'pcs', category: 'Fasteners', isMissing: false },
  { id: 47, name: 'O-Ring Set 200pcs', stock: 50, unit: 'units', category: 'Fasteners', isMissing: false },
  { id: 50, name: 'Cable Gland PG9', stock: 120, unit: 'pcs', category: 'Fasteners', isMissing: false },

  // Electronics
  { id: 8, name: 'ESP32 Controller V2', stock: 45, unit: 'units', category: 'Electronics', isMissing: false },
  { id: 9, name: 'Proximity Sensor IR', stock: 85, unit: 'units', category: 'Electronics', isMissing: false },
  { id: 10, name: '10k Ohm Resistor Pack', stock: 5000, unit: 'pcs', category: 'Electronics', isMissing: false },
  { id: 11, name: 'Solder Wire 100g', stock: 30, unit: 'units', category: 'Electronics', isMissing: false },
  { id: 12, name: 'Breadboard 830pt', stock: 60, unit: 'units', category: 'Electronics', isMissing: false },
  { id: 13, name: 'Relay Module 4-Channel', stock: 25, unit: 'units', category: 'Electronics', isMissing: false },
  { id: 14, name: 'Li-Po Battery 2000mAh', stock: 12, unit: 'units', category: 'Electronics', isMissing: false },
  { id: 15, name: 'Status LED Red 5mm', stock: 2000, unit: 'pcs', category: 'Electronics', isMissing: false },
  { id: 42, name: 'PLC Module Base', stock: 4, unit: 'units', category: 'Electronics', isMissing: false },
  { id: 46, name: 'Flux Paste 50g', stock: 22, unit: 'units', category: 'Electronics', isMissing: false },
  { id: 48, name: 'Thermal Paste HY510', stock: 100, unit: 'units', category: 'Electronics', isMissing: false },
  { id: 51, name: 'Power Supply 12V 10A', stock: 14, unit: 'units', category: 'Electronics', isMissing: false },

  // Motors
  { id: 16, name: 'DC Motor 12V 250W', stock: 8, unit: 'units', category: 'Motors', isMissing: false },
  { id: 17, name: 'Stepper Motor NEMA17', stock: 34, unit: 'units', category: 'Motors', isMissing: false },
  { id: 18, name: 'Servo Motor MG996R', stock: 56, unit: 'units', category: 'Motors', isMissing: false },
  { id: 19, name: 'Brushless Motor 2200KV', stock: 15, unit: 'units', category: 'Motors', isMissing: false },
  { id: 20, name: 'Gearbox 1:50 Reduction', stock: 22, unit: 'units', category: 'Motors', isMissing: false },

  // Materials
  { id: 21, name: 'Aluminum Profile 20x20', stock: 120, unit: 'm', category: 'Materials', isMissing: false },
  { id: 22, name: 'Steel Plate 2mm 1x1m', stock: 15, unit: 'units', category: 'Materials', isMissing: false },
  { id: 23, name: 'Plexiglass Sheet 5mm', stock: 10, unit: 'units', category: 'Materials', isMissing: false },
  { id: 24, name: 'Copper Tube 10mm', stock: 45, unit: 'm', category: 'Materials', isMissing: false },
  { id: 25, name: 'Carbon Fiber Rod 3mm', stock: 200, unit: 'm', category: 'Materials', isMissing: false },
  { id: 52, name: 'Linear Rail 400mm', stock: 20, unit: 'units', category: 'Materials', isMissing: false },

  // Cables & Consumables
  { id: 26, name: 'Power Cord C13 2m', stock: 100, unit: 'units', category: 'Cables', isMissing: false },
  { id: 27, name: 'Ethernet Cat6 5m', stock: 65, unit: 'units', category: 'Cables', isMissing: false },
  { id: 28, name: 'Jumper Wire M-M 20cm', stock: 1500, unit: 'pcs', category: 'Cables', isMissing: false },
  { id: 29, name: 'HDMI Cable 4K 1.5m', stock: 40, unit: 'units', category: 'Cables', isMissing: false },
  { id: 30, name: 'Heat Shrink Tube 10mm', stock: 500, unit: 'm', category: 'Cables', isMissing: false },
  { id: 32, name: 'Electrical Tape Black', stock: 150, unit: 'units', category: 'Consumables', isMissing: false },
  { id: 33, name: 'Super Glue 20g', stock: 85, unit: 'units', category: 'Consumables', isMissing: false },
  { id: 34, name: 'WD-40 Lubricant 400ml', stock: 40, unit: 'units', category: 'Consumables', isMissing: false },
  { id: 35, name: 'Sandpaper P240', stock: 200, unit: 'pcs', category: 'Consumables', isMissing: false },
  { id: 36, name: 'Nylon Gloves L-Size', stock: 300, unit: 'pcs', category: 'Consumables', isMissing: false },
  { id: 49, name: 'Masking Tape 25mm', stock: 60, unit: 'units', category: 'Consumables', isMissing: false },

  // Tools & Misc
  { id: 31, name: 'Precision Screwdriver Set', stock: 12, unit: 'units', category: 'Tools', isMissing: false },
  { id: 37, name: 'Storage Box Large', stock: 25, unit: 'units', category: 'Misc', isMissing: false },
  { id: 41, name: 'Pneumatic Cylinder 50mm', stock: 6, unit: 'units', category: 'Misc', isMissing: false },
  { id: 44, name: 'Zip Tie 4x200 Black', stock: 10000, unit: 'pcs', category: 'Misc', isMissing: false },
  { id: 45, name: 'Multimeter Digital', stock: 5, unit: 'units', category: 'Tools', isMissing: false },
]

const CATEGORIES = ['All', 'Fasteners', 'Electronics', 'Motors', 'Materials', 'Cables', 'Tools', 'Consumables', 'Misc']
const APP_VERSION = '5.6' // Final Fixed for Deployment

function App() {
  const [role, setRole] = useState('assembler')
  const [view, setView] = useState('items')
  const [materials, setMaterials] = useState(() => {
    try {
      const savedVersion = localStorage.getItem('factory_v') || '0'; if (parseFloat(savedVersion) < 4.1) { localStorage.removeItem('factory_materials'); return DEFAULT_MATERIALS; }
      const saved = localStorage.getItem('factory_materials'); return saved ? JSON.parse(saved) : DEFAULT_MATERIALS;
    } catch (e) { return DEFAULT_MATERIALS; }
  })
  const [templates, setTemplates] = useState(() => { try { const saved = localStorage.getItem('factory_templates'); return saved ? JSON.parse(saved) : [] } catch(e) { return [] } })
  const [searchTerm, setSearchTerm] = useState(''); const [selectedCategory, setSelectedCategory] = useState('All'); const [sortBy, setSortBy] = useState('name-asc');
  const [toasts, setToasts] = useState([]); const [showAddModal, setShowAddModal] = useState(false); const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [pinnedIds, setPinnedIds] = useState(() => { try { const saved = localStorage.getItem('factory_pinned'); return saved ? JSON.parse(saved) : [] } catch(e) { return [] } })
  const [requests, setRequests] = useState(() => { try { const saved = localStorage.getItem('factory_requests'); return saved ? JSON.parse(saved) : [] } catch(e) { return [] } })

  useEffect(() => { localStorage.setItem('factory_requests', JSON.stringify(requests)); localStorage.setItem('factory_materials', JSON.stringify(materials)); localStorage.setItem('factory_templates', JSON.stringify(templates)); localStorage.setItem('factory_pinned', JSON.stringify(pinnedIds)); localStorage.setItem('factory_v', APP_VERSION); }, [requests, materials, templates, pinnedIds])
  const notify = (message) => { const id = Date.now(); setToasts(prev => [...prev, { id, message }]); setTimeout(() => { setToasts(prev => prev.filter(t => t.id !== id)) }, 4000) }
  const handleCloseModals = () => { setShowAddModal(false); setShowTemplateModal(false); }

  const addRequest = (materialId, qtyStr) => {
    const mat = materials.find(m => m.id === materialId); if (!mat || mat.isMissing) return notify("❌ Товара нет в наличии!");
    const quantity = Number(qtyStr); if (!quantity || quantity <= 0) return notify("❌ Выберите количество");
    setRequests(prev => [{ id: Date.now() + Math.random(), materialId, materialName: mat.name, quantity, unit: mat.unit, requester: 'Сборщик Цех-А', status: 'pending', timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }, ...prev])
  }

  const orderTemplate = (template, unitsStr) => {
    const units = Number(unitsStr); if (!units || units <= 0) return notify("❌ Укажите количество наборов");
    template.items.forEach(item => { const mat = materials.find(m => m.id === item.materialId); if (mat && !mat.isMissing) addRequest(mat.id, String(item.qty * units)); });
    notify(`🚀 Набор "${template.name}" заказан!`)
  }

  const updateStock = (id, newStock) => { setMaterials(prev => prev.map(m => m.id === id ? { ...m, stock: Math.max(0, Number(newStock)) } : m)) }
  const toggleMissing = (id) => { setMaterials(prev => prev.map(m => m.id === id ? { ...m, isMissing: !m.isMissing, stock: !m.isMissing ? 0 : m.stock } : m)) }
  const handleFinishDelivery = (req) => {
    setMaterials(prev => prev.map(m => m.id === req.materialId ? { ...m, stock: Math.max(0, m.stock - req.quantity) } : m));
    setRequests(prev => prev.map(r => r.id === req.id ? {...r, status: 'delivered'} : r));
    notify(`✅ Выдано: Списано ${req.quantity} ${req.unit} со склада.`);
  }

  const resetFilters = () => { setSearchTerm(''); setSelectedCategory('All'); setSortBy('name-asc'); }
  const processedMaterials = useMemo(() => {
    return materials
      .filter(m => (m.name.toLowerCase().includes(searchTerm.toLowerCase()) && (selectedCategory === 'All' || m.category === selectedCategory)))
      .sort((a, b) => {
        if (role === 'assembler') { const aPinned = pinnedIds.includes(a.id); const bPinned = pinnedIds.includes(b.id); if (aPinned && !bPinned) return -1; if (!aPinned && bPinned) return 1; }
        if (sortBy === 'name-asc') return a.name.localeCompare(b.name); if (sortBy === 'name-desc') return b.name.localeCompare(a.name);
        if (sortBy === 'stock-asc') return a.stock - b.stock; if (sortBy === 'stock-desc') return b.stock - a.stock;
        return 0;
      })
  }, [materials, searchTerm, selectedCategory, sortBy, pinnedIds, role])

  return (
    <div className="container" style={{ paddingBottom: '3rem' }}>
      <div className="toast-container">{toasts.map(t => <div key={t.id} className="toast">{t.message}</div>)}</div>

      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', padding: '1.2rem 1.5rem', background: 'rgba(30, 41, 59, 0.4)', borderRadius: '24px', border: '1px solid var(--glass-border)', backdropFilter: 'blur(10px)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <img src="/logo.png" style={{ height: '56px', borderRadius: '12px' }} alt="BringIt Logo" />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <h1 className="brand-title">Bring<span className="brand-it">It</span></h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '2px' }}>STOCK LOGISTICS HUB</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '10px', background: 'rgba(0,0,0,0.3)', padding: '6px', borderRadius: '16px' }}>
          <button className={role === 'assembler' ? 'role-btn-active' : 'secondary'} onClick={() => { setRole('assembler'); setView('items'); resetFilters(); }}>Сборщик</button>
          <button className={role === 'warehouse' ? 'role-btn-active' : 'secondary'} onClick={() => { setRole('warehouse'); setView('orders'); resetFilters(); }}>Кладовщик</button>
        </div>
      </header>

      {role === 'assembler' ? (
        <section className="animate-in">
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}><button onClick={() => setView('items')} className={view === 'items' ? 'primary' : 'secondary'}>Весь каталог</button><button onClick={() => setView('templates')} className={view === 'templates' ? 'primary' : 'secondary'}>Готовые наборы</button><button onClick={() => setView('my-req')} className={view === 'my-req' ? 'primary' : 'secondary'}>Мои заявки 📊</button></div>
          {view === 'items' ? (
            <>
              <div className="glass-card" style={{ marginBottom: '1.5rem', padding: '1rem' }}><div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}><input placeholder="🔍 Поиск деталей..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={{ flex: 1, minWidth: '200px' }} /><select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} style={{ flex: '0 0 160px' }}>{CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}</select></div></div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>{processedMaterials.map(mat => ( <MaterialCard key={mat.id} material={mat} isPinned={pinnedIds.includes(mat.id)} onTogglePin={() => setPinnedIds(prev => prev.includes(mat.id) ? prev.filter(p => p !== mat.id) : [mat.id, ...prev])} onSend={(q) => addRequest(mat.id, q)} /> ))}</div>
            </>
          ) : view === 'templates' ? (
            <div className="animate-in"><div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}><h2>Наборы инвентаря</h2></div><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>{templates.map(tpl => ( <TemplateCard key={tpl.id} template={tpl} materials={materials} onOrder={(units) => orderTemplate(tpl, units)} /> ))}</div></div>
          ) : (
            <div className="animate-in"><div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}><h2>Статус моих заявок</h2></div><div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>{requests.length === 0 ? <div className="glass-card" style={{ padding: '4rem', textAlign: 'center', opacity: 0.5 }}>Вы еще ничего не заказывали.</div> : requests.map(req => ( <div key={req.id} className="glass-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem' }}><div><div style={{ fontWeight: 800 }}>{req.materialName}</div><div style={{ fontSize: '0.8rem', opacity: 0.7 }}>Кол-во: {req.quantity} {req.unit} • {req.timestamp}</div></div><div className={`badge badge-${req.status}`}>{req.status === 'pending' ? 'В очереди' : req.status === 'working' ? 'Собирается' : 'Выдано ✅'}</div></div> ))}</div></div>
          )}
        </section>
      ) : (
        <section className="animate-in">
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}><button onClick={() => setView('orders')} className={view === 'orders' ? 'primary' : 'secondary'}>Очередь выдачи</button><button onClick={() => setView('inventory')} className={view === 'inventory' ? 'primary' : 'secondary'}>Управление складом ⚙️</button></div>
          {view === 'orders' ? (
             <div className="animate-in"><div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}><h2>Активные заявки</h2><button className="success" style={{ background: 'var(--accent-orange)' }}>+ Новый товар</button></div><div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>{requests.length === 0 ? <div className="glass-card" style={{ padding: '5rem', textAlign: 'center', opacity: 0.5 }}>Заявок пока нет.</div> : requests.map(req => ( <div key={req.id} className="glass-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.2rem' }}><div><div style={{ fontWeight: 800, fontSize: '1.1rem' }}>{req.materialName}</div><div style={{ color: 'var(--text-secondary)', fontSize: '0.86rem' }}>Количество: {req.quantity} {req.unit}</div></div><div style={{ display: 'flex', gap: '10px' }}>{req.status === 'pending' && <button className="primary" onClick={() => (setRequests(prev => prev.map(r => r.id === req.id ? {...r, status: 'working'} : r)))}>В работе</button>}{req.status === 'working' && <button className="success" onClick={() => handleFinishDelivery(req)} style={{ background: 'var(--accent-emerald)' }}>Выдать и списать</button>}<button className="secondary" onClick={() => (setRequests(prev => prev.filter(r => r.id !== req.id)))} style={{ padding: '0.8rem' }}>×</button></div></div> ))}</div></div>
          ) : (
             <div className="animate-in"><div className="glass-card" style={{ marginBottom: '1.5rem', padding: '1rem' }}><div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}><input placeholder="🔍 Поиск..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={{ flex: 1, minWidth: '200px' }} /><select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} style={{ flex: '0 0 160px' }}>{CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}</select><select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ flex: '0 0 180px' }}><option value="name-asc">А-Я</option><option value="name-desc">Я-А</option><option value="stock-asc">Меньше всего</option><option value="stock-desc">Больше всего</option></select></div></div><div className="glass-card" style={{ padding: 0, overflowX: 'auto' }}><table><thead><tr><th>Товар</th><th>На складе</th><th>Управление</th></tr></thead><tbody>{processedMaterials.map(m => ( <tr key={m.id} className={m.isMissing ? 'card-missing' : ''}><td><div>{m.name}</div><div style={{ fontSize: '0.7rem', opacity: 0.5 }}>{m.category}</div></td><td><div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><button className="secondary" style={{ padding: '4px 8px' }} onClick={() => updateStock(m.id, m.stock - 1)}>-</button><input type="number" onFocus={(e) => e.target.select()} value={m.stock} onChange={(e) => updateStock(m.id, e.target.value)} style={{ width: '80px', textAlign: 'center' }} /><button className="secondary" style={{ padding: '4px 8px' }} onClick={() => updateStock(m.id, m.stock + 1)}>+</button></div></td><td><button onClick={() => toggleMissing(m.id)} className={m.isMissing ? 'primary' : 'secondary'} style={{ background: m.isMissing ? 'var(--accent-red)' : 'transparent', color: m.isMissing ? '#fff' : 'var(--accent-red)', border: '1px solid var(--accent-red)', fontSize: '0.65rem' }}>{m.isMissing ? 'ВОССТАНОВИТЬ' : 'НЕТ В НАЛИЧИИ'}</button></td></tr> ))}</tbody></table></div></div>
          )}
        </section>
      )}
    </div>
  )
}

function PinIcon({ pinned }) {
  const color = pinned ? 'var(--accent-orange)' : 'rgba(255,255,255,0.2)';
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill={pinned ? color : 'none'} stroke={color} strokeWidth="2" transform={pinned ? "rotate(45)" : ""} style={{ transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}>
      <path d="M12 2L4.5 9V11H11V18L12 21L13 18V11H19.5V9L12 2Z"></path>
    </svg>
  )
}

function MaterialCard({ material, onSend, isPinned, onTogglePin }) {
  const [qty, setQty] = useState("0"); 
  return (
    <div className={`glass-card ${material?.isMissing ? 'card-missing' : ''}`} style={{ 
      display: 'flex', flexDirection: 'column', gap: '0.8rem', position: 'relative',
      border: isPinned ? '2px solid var(--accent-orange)' : '1px solid var(--glass-border)'
    }}>
      <button onClick={onTogglePin} style={{ position: 'absolute', top: '12px', right: '12px', background: isPinned ? 'rgba(249, 115, 22, 0.1)' : 'rgba(255,255,255,0.03)', border: '1px solid ' + (isPinned ? 'var(--accent-orange)' : 'rgba(255,255,255,0.1)'), padding: '8px', borderRadius: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', justify-content: 'center', gap: '6px' }}>
        <PinIcon pinned={isPinned} />
        {isPinned && <span style={{ fontSize: '0.65rem', color: 'var(--accent-orange)', fontWeight: '800', textTransform: 'uppercase' }}>Открепить</span>}
      </button>
      {material?.isMissing && <div style={{ background: 'var(--accent-red)', color: '#fff', fontSize: '0.65rem', padding: '4px 10px', fontWeight: 900, borderRadius: '6px', width: 'fit-content' }}>НЕТ НА СКЛАДЕ</div>}
      <div style={{ fontSize: '0.65rem', color: 'var(--accent-orange)', fontWeight: 'bold' }}>{material?.category}</div>
      <h3 style={{ fontSize: '1rem', fontWeight: 700, minHeight: '3.2rem', paddingRight: '70px' }}>{material?.name}</h3>
      <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
        <input type="number" onFocus={(e) => e.target.select()} disabled={material?.isMissing} value={qty} onChange={(e) => setQty(e.target.value)} onBlur={(e) => qty === "" && setQty("0")} style={{ flex: '0 0 80px', textAlign: 'center' }} />
        <button disabled={material?.isMissing} className="primary" onClick={() => { if(Number(qty) > 0) { onSend(qty); setQty("0"); } }} style={{ flex: 1 }}>Заказать</button>
      </div>
    </div>
  )
}

function TemplateCard({ template, materials, onOrder }) {
  const [units, setUnits] = useState("1"); const missingPart = template.items.find(it => materials.find(m => m.id === it.materialId)?.isMissing); const isBlocked = !!missingPart;
  return (
    <div className="glass-card" style={{ border: isBlocked ? '2px solid var(--accent-red)' : '1px solid var(--accent-orange)', opacity: isBlocked ? 0.7 : 1 }}>
      <h3 style={{ fontSize: '1.2rem', marginBottom: '1.2rem' }}>{template.name}</h3>
      <div style={{ marginBottom: '1.5rem' }}>{template.items.map(item => { const mat = materials.find(m => m.id === item.materialId); return ( <div key={item.materialId} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '4px', color: mat?.isMissing ? 'var(--accent-red)' : 'inherit', fontWeight: mat?.isMissing ? 700 : 400 }}><span>{mat?.name}</span><b>x{item.qty}</b></div> ) })}</div>
      <div style={{ display: 'flex', gap: '10px' }}>
        <input type="number" onFocus={(e) => e.target.select()} disabled={isBlocked} value={units} onChange={(e) => setUnits(e.target.value)} style={{ width: '80px', textAlign: 'center' }} />
        <button disabled={isBlocked} className="primary" style={{ flex: 1 }} onClick={() => onOrder(units)}>Заказать {units}</button>
      </div>
    </div>
  )
}

export default App
