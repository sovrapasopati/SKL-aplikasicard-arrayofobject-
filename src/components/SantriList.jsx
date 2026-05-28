import SantriCard from "../SantriCard";

function SantriList({data}){
    return(
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "8px",
        }}>
          {data.map((santri, index) => (
            <SantriCard key={index} {...santri} />
          ))}
        </div>
    )
}

export default SantriList;