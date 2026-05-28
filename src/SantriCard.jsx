import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SantriCard.css";

function SantriCard({ id, nama, nilai, kehadiran, foto, fotoUrl, kejahatan }) {
  const [flipped, setFlipped] = useState(false);
  const navigate = useNavigate();
  const lulus = nilai >= 60;
  const status = lulus ? "Lulus" : "Remidial";
  const inisial = nama.split(" ").slice(0, 2).map(w => w[0].toUpperCase()).join("");
  const fotoSrc = foto || fotoUrl || null;

  const handleFlip = () => setFlipped(!flipped);

  const handleDetail = (e) => {
    e.stopPropagation(); // jangan trigger flip
    navigate(`/santri/${id}`);
  };

  return (
    <div
      className={`card-scene${flipped ? " is-flipped" : ""}`}
      onClick={handleFlip}
    >
      <div className="card-inner">

        {/* ===== DEPAN ===== */}
        <div className="card-face card-front">
          <div className="santri-photo-wrap">
            {fotoSrc ? (
              <img src={fotoSrc} alt={nama} className="santri-photo"
                onError={e => { e.target.style.display='none'; e.target.nextSibling.style.display='flex'; }}
              />
            ) : null}
            <div className="santri-photo-placeholder" style={{ display: fotoSrc ? 'none' : 'flex' }}>
              {inisial}
            </div>
          </div>

          <div className="santri-info">
            <h3 className="santri-nama">{nama}</h3>
            <span className={`badge ${status.toLowerCase()}`}>
              <span className="badge-dot" />
              {status}
            </span>
          </div>

          <div className="santri-divider" />

          <div className="santri-stats">
            <div className="stat-block">
              <span className="stat-value">{nilai}</span>
              <span className="stat-label">Nilai</span>
              <div className="stat-bar-wrap">
                <div className="stat-bar nilai" style={{ width: `${nilai}%` }} />
              </div>
            </div>
            <div className="stat-block">
              <span className="stat-value">{kehadiran}%</span>
              <span className="stat-label">Kehadiran</span>
              <div className="stat-bar-wrap">
                <div className="stat-bar kehadiran" style={{ width: `${kehadiran}%` }} />
              </div>
            </div>
          </div>

          <div className="card-deco">
            <span className="card-deco-dot" />
            <span className="card-deco-line" />
            <span className="card-deco-dot" />
          </div>
        </div>

        {/* ===== BELAKANG ===== */}
        <div className="card-face card-back">
          <div className="card-back-icon">☠️</div>
          <h3 className="card-back-nama">{nama}</h3>
          <div className="card-back-divider" />
          <p className="card-back-text">{kejahatan}</p>

          <button className="btn-lihat-lebih" onClick={handleDetail}>
            Lihat Lebih Banyak →
          </button>
        </div>

      </div>
    </div>
  );
}

export default SantriCard;
