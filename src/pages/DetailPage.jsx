import { useParams, useNavigate } from 'react-router-dom';
import { daftarSantri } from '../data/santriData';
import './DetailPage.css';

function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const santri = daftarSantri.find(s => s.id === id);

  if (!santri) {
    return (
      <div className="detail-not-found">
        <p>Santri tidak ditemukan.</p>
        <button onClick={() => navigate('/')} className="btn-back">← Kembali</button>
      </div>
    );
  }

  const fotoSrc = santri.foto || santri.fotoUrl || null;
  const inisial = santri.nama.split(' ').slice(0, 2).map(w => w[0].toUpperCase()).join('');
  const paragraphs = santri.bioSingkat.trim().split('\n\n');

  return (
    <div className="detail-page">
      <div className="detail-page-inner">
        <button className="btn-back" onClick={() => navigate(-1)}>
          ← Kembali
        </button>

        <div className="detail-container">
          {/* ===== SIDEBAR ===== */}
          <aside className="detail-sidebar">
            {/* Foto */}
            <div className="detail-photo-wrap">
              {fotoSrc ? (
                <>
                  <img
                    src={fotoSrc}
                    alt={santri.nama}
                    className="detail-photo"
                    onError={e => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="detail-photo-placeholder" style={{ display: 'none' }}>
                    {inisial}
                  </div>
                </>
              ) : (
                <div className="detail-photo-placeholder">{inisial}</div>
              )}
            </div>

            {/* Info */}
            <div className="detail-meta">
              <div className="meta-row">
                <span className="meta-label">Lahir</span>
                <span className="meta-value">{santri.lahir}</span>
                {santri.tempatLahir && santri.tempatLahir !== '—' && (
                  <span className="meta-sub">{santri.tempatLahir}</span>
                )}
              </div>

              <div className="meta-row">
                <span className="meta-label">Wafat</span>
                <span className="meta-value">{santri.wafat || 'Masih hidup'}</span>
                {santri.tempatWafat && (
                  <span className="meta-sub">{santri.tempatWafat}</span>
                )}
              </div>

              <div className="meta-row">
                <span className="meta-label">Kebangsaan</span>
                <span className="meta-value">{santri.kebangsaan}</span>
              </div>

              <div className="meta-row">
                <span className="meta-label">Profesi</span>
                <span className="meta-value">{santri.profesi}</span>
              </div>
            </div>

            {/* Stats */}
            <div className="detail-stats">
              <div className="detail-stat">
                <div className="detail-stat-header">
                  <span className="detail-stat-label">Nilai</span>
                  <span className="detail-stat-value">{santri.nilai}</span>
                </div>
                <div className="detail-bar-wrap">
                  <div className="detail-bar nilai" style={{ width: `${santri.nilai}%` }} />
                </div>
              </div>
              <div className="detail-stat">
                <div className="detail-stat-header">
                  <span className="detail-stat-label">Kehadiran</span>
                  <span className="detail-stat-value">{santri.kehadiran}%</span>
                </div>
                <div className="detail-bar-wrap">
                  <div className="detail-bar kehadiran" style={{ width: `${santri.kehadiran}%` }} />
                </div>
              </div>
            </div>

            {santri.wikipedia && (
              <a
                href={santri.wikipedia}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wiki"
              >
                Baca di Wikipedia ↗
              </a>
            )}
          </aside>

          {/* ===== MAIN ===== */}
          <main className="detail-main">
            <h1 className="detail-nama">{santri.nama}</h1>
            <p className="detail-tagline">"{santri.kejahatan}"</p>
            <div className="detail-divider" />
            <div className="detail-bio">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default DetailPage;
