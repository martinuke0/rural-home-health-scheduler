export default function Home() {
  return (
    <main style={{ fontFamily: 'system-ui', maxWidth: 800, margin: '40px auto', padding: 20 }}>
      <h1>Rural Home Health Scheduler</h1>
      <p>Matching aides to shifts where demand exceeds supply — rural counties across America.</p>
      <h2>Request Care</h2>
      <form style={{ display: 'grid', gap: 12 }}>
        <input placeholder="Family contact" required />
        <input placeholder="Phone" required />
        <input placeholder="Patient needs (mobility, meds, companionship...)" />
        <button type="submit" style={{ padding: 12, background: '#05a', color: '#fff', border: 0 }}>Submit Request</button>
      </form>
    </main>
  )
}