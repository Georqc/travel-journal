import marker from "../images/marker.png";
export default function Entry(props) {
  console.log(props.entry);
  return (
    <main className="main-container">
      <img
        src={props.entry.img.src}
        alt={props.entry.img.alt}
        className="item-image"
      />
      <div className="item-info">
        <div className="item-place">
          <img src={marker} alt="marker image" className="marker" />
          <p className="country">{props.entry.country}</p>
          <a
            href={props.entry.googleMapsLink}
            className="item-view"
            target="_blank"
          >
            View on Google Maps
          </a>
        </div>
        <h2 className="place-header">{props.entry.title}</h2>
        <p className="dates">{props.entry.dates}</p>
        <p className="description">{props.entry.text}</p>
      </div>
    </main>
  );
}
