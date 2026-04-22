export default function Home() {
  return (
    <main style={{
      background: '#0a0a0f',
      minHeight: '100vh',
      color: 'white',
      fontFamily: 'sans-serif'
    }}>

      {/* NAV */}
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 2rem',
        borderBottom: '1px solid #2a2a38'
      }}>
        <h1 style={{color: '#7c5cfc'}}>PromptMarket</h1>
        <button style={{
          background: '#7c5cfc',
          color: 'white',
          border: 'none',
          padding: '0.5rem 1.5rem',
          borderRadius: '8px',
          cursor: 'pointer'
        }}>S'inscrire</button>
      </nav>

      {/* HERO */}
      <div style={{
        textAlign: 'center',
        padding: '5rem 2rem'
      }}>
        <h1 style={{fontSize: '3rem', marginBottom: '1rem'}}>
          La marketplace des <span style={{color: '#7c5cfc'}}>outils IA</span>
        </h1>
        <p style={{color: '#8882a8', fontSize: '1.2rem', marginBottom: '2rem'}}>
          Achetez et vendez des prompts, workflows et GPTs premium
        </p>
        <button style={{
          background: '#7c5cfc',
          color: 'white',
          border: 'none',
          padding: '1rem 2.5rem',
          borderRadius: '10px',
          fontSize: '1rem',
          cursor: 'pointer'
        }}>Explorer les ressources</button>
      </div>

      {/* PRODUITS */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '1.5rem',
        padding: '2rem',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {[
          {emoji: '🧠', title: 'Mega Prompt Pack Marketing', price: '19€', category: 'Prompt'},
          {emoji: '⚡', title: 'Workflow Make.com IA', price: '34€', category: 'Workflow'},
          {emoji: '🤖', title: 'GPT Consultant Business', price: '27€', category: 'GPT'},
          {emoji: '📋', title: 'Template Notion PKM', price: '22€', category: 'Template'},
          {emoji: '🎨', title: 'Prompts Midjourney Pro', price: '15€', category: 'Prompt'},
          {emoji: '📦', title: 'Bundle Freelance IA', price: '49€', category: 'Bundle'},
        ].map((p, i) => (
          <div key={i} style={{
            background: '#111118',
            border: '1px solid #2a2a38',
            borderRadius: '16px',
            padding: '1.5rem',
            cursor: 'pointer'
          }}>
            <div style={{fontSize: '2.5rem', marginBottom: '0.5rem'}}>{p.emoji}</div>
            <div style={{color: '#7c5cfc', fontSize: '0.8rem', marginBottom: '0.3rem'}}>{p.category}</div>
            <div style={{fontWeight: 'bold', marginBottom: '0.5rem'}}>{p.title}</div>
            <div style={{color: '#00e5b0', fontWeight: 'bold', fontSize: '1.2rem'}}>{p.price}</div>
            <button style={{
              width: '100%',
              marginTop: '1rem',
              background: 'rgba(124,92,252,0.1)',
              border: '1px solid #7c5cfc',
              color: '#7c5cfc',
              padding: '0.5rem',
              borderRadius: '8px',
              cursor: 'pointer'
            }}>Acheter</button>
          </div>
        ))}
      </div>

    </main>
  )
}