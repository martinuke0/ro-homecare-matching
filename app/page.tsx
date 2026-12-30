const caregivers = [
  { name: 'Elena Popescu', city: 'Bucuresti Ilfov', experience: '8 ani', speciality: 'Varstnici, medicatie', rating: 4.9 },
  { name: 'Andrei Ionescu', city: 'Cluj', experience: '5 ani', speciality: 'Post-spital, mobilitate', rating: 4.7 },
  { name: 'Maria Vasilescu', city: 'Iasi rural', experience: '12 ani', speciality: 'Companionship, daily care', rating: 5.0 },
];

export default function Home() {
  return (
    <div style={{maxWidth: 900, margin: '0 auto', padding: 20}}>
      <h1>Ingrijire la Domiciliu</h1>
      <p>Ingrijitori verificati pentru familii din Romania - focus pe zone cu oferta limitata.</p>
      <h2>Ingrijitori disponibili</h2>
      {caregivers.map((c, i) => (
        <div key={i} style={{background: 'white', padding: 16, margin: '12px 0', borderRadius: 8, boxShadow: '0 1px 3px rgba(0,0,0,0.1)'}}>
          <strong>{c.name}</strong> - {c.city}<br />
          Experienta: {c.experience} | {c.speciality}<br />
          Rating: {c.rating}
          <br /><button style={{marginTop: 8, padding: '8px 16px', background: '#198754', color: 'white', border: 'none', borderRadius: 4}}>Solicita potrivire</button>
        </div>
      ))}
      <section style={{marginTop: 40}}>
        <h3>De ce merita</h3>
        <ul>
          <li>Populatie in varsta + emigrare = cerere reala</li>
          <li>Zone rurale si peri-urbane slab deservite</li>
          <li>Model de fee pe plasare sau comision</li>
        </ul>
      </section>
    </div>
  );
}
